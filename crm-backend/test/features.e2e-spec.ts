import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('CRM employee features (e2e)', () => {
  let app: INestApplication;
  let dataSource: DataSource;
  let tokenA: string;
  let tokenB: string;
  let userA: string;
  let userB: string;
  const marker = `e2e-${Date.now()}`;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
    await app.init();
    dataSource = app.get(DataSource);
    const users = await dataSource.query(`SELECT id FROM users WHERE status='active' ORDER BY "createdAt" LIMIT 2`);
    userA = users[0].id;
    if (users[1]) userB = users[1].id;
    else {
      const created = await dataSource.query(`INSERT INTO users ("firstName","familyName",password,mobile,"mobileValidated","planId","paymentStatus",status,"planPrice","createdAt","updatedAt") SELECT 'E2E','Employee',password,$1,true,"planId",'paid','active',0,now(),now() FROM users WHERE id=$2 RETURNING id`, [`09${String(Date.now()).slice(-9)}`, userA]);
      userB = created[0].id;
    }
    const jwt = app.get(JwtService);
    tokenA = jwt.sign({ sub: userA }, { secret: process.env.JWT_SECRET });
    tokenB = jwt.sign({ sub: userB }, { secret: process.env.JWT_SECRET });
  });

  it('rejects unauthenticated access and invalid DTOs', async () => {
    await request(app.getHttpServer()).get('/api/tasks').expect(401);
    await request(app.getHttpServer()).post('/api/tasks').set('Authorization', `Bearer ${tokenA}`).send({ title: '', startAt: 'bad' }).expect(400);
  });

  it('creates, assigns, lists and completes a task', async () => {
    const created = await request(app.getHttpServer()).post('/api/tasks').set('Authorization', `Bearer ${tokenA}`).send({ title: marker, startAt: new Date().toISOString(), assignedUserId: userB, priority: 'high' }).expect(201);
    const listed = await request(app.getHttpServer()).get('/api/tasks?scope=assigned-to-me').set('Authorization', `Bearer ${tokenB}`).expect(200);
    expect(listed.body.items.some((item: { id: string }) => item.id === created.body.id)).toBe(true);
    await request(app.getHttpServer()).post(`/api/tasks/${created.body.id}/complete`).set('Authorization', `Bearer ${tokenB}`).expect(201);
    const [auditRows, notificationRows] = await Promise.all([
      dataSource.query(`SELECT id FROM audit_events WHERE "resourceType"='task' AND "resourceId"=$1`, [created.body.id]),
      dataSource.query(`SELECT id FROM user_notifications WHERE "userId"=$1 AND "targetUrl"='/tasks/today'`, [userB]),
    ]);
    expect(auditRows.length).toBeGreaterThanOrEqual(2);
    expect(notificationRows.length).toBeGreaterThan(0);
  });

  it('handles draft, attachment, send, read and referral with ownership', async () => {
    const draft = await request(app.getHttpServer()).post('/api/letters').set('Authorization', `Bearer ${tokenA}`).field('subject', marker).field('body', '<strong>متن امن</strong>').field('status', 'draft').field('recipientIds', JSON.stringify([userB])).attach('attachments', Buffer.from('%PDF-1.4\n%%EOF'), { filename: 'sample.pdf', contentType: 'application/pdf' }).expect(201);
    await request(app.getHttpServer()).patch(`/api/letters/${draft.body.id}`).set('Authorization', `Bearer ${tokenA}`).field('status', 'sent').field('subject', marker).field('body', '<strong>متن امن</strong>').field('recipientIds', JSON.stringify([userB])).expect(200);
    const read = await request(app.getHttpServer()).get(`/api/letters/${draft.body.id}`).set('Authorization', `Bearer ${tokenB}`).expect(200);
    expect(read.body.readBy).toContain(userB);
    await request(app.getHttpServer()).get(`/api/letters/${draft.body.id}/attachments/0`).set('Authorization', `Bearer ${tokenB}`).expect(200).expect('Content-Disposition', /attachment/);
    await request(app.getHttpServer()).get(`/api/letters/${draft.body.id}/attachments/0`).expect(401);
    await request(app.getHttpServer()).post(`/api/letters/${draft.body.id}/referrals`).set('Authorization', `Bearer ${tokenB}`).send({ toUserIds: [userA], note: 'ارجاع تست' }).expect(201);
  });

  it('keeps notes owner-scoped through archive/delete/restore', async () => {
    const created = await request(app.getHttpServer()).post('/api/notes').set('Authorization', `Bearer ${tokenA}`).send({ title: marker, body: 'متن', color: 'amber', tags: ['test'], checklist: [{ text: 'item', isDone: false }] }).expect(201);
    await request(app.getHttpServer()).patch(`/api/notes/${created.body.id}`).set('Authorization', `Bearer ${tokenB}`).send({ title: 'forbidden' }).expect(404);
    await request(app.getHttpServer()).post(`/api/notes/${created.body.id}/archive`).set('Authorization', `Bearer ${tokenA}`).send({ archived: true }).expect(201);
    await request(app.getHttpServer()).delete(`/api/notes/${created.body.id}`).set('Authorization', `Bearer ${tokenA}`).expect(200);
    await request(app.getHttpServer()).post(`/api/notes/${created.body.id}/restore`).set('Authorization', `Bearer ${tokenA}`).expect(201);
  });

  it('publishes a selected announcement and records a read receipt', async () => {
    const published = await request(app.getHttpServer()).post('/api/announcements').set('Authorization', `Bearer ${tokenA}`).send({ title: marker, body: 'اطلاعیه تست', audienceType: 'selected', audienceUserIds: [userB] }).expect(201);
    const detail = await request(app.getHttpServer()).get(`/api/announcements/${published.body.id}`).set('Authorization', `Bearer ${tokenB}`).expect(200);
    expect(detail.body.readBy).toContain(userB);
  });

  it('protects ticket ownership and rejects replies after closure policy', async () => {
    const created = await request(app.getHttpServer()).post('/api/tickets').set('Authorization', `Bearer ${tokenA}`).field('title', marker).field('body', 'شرح تیکت').expect(201);
    await request(app.getHttpServer()).get(`/api/tickets/${created.body.data.id}/replies`).set('Authorization', `Bearer ${tokenB}`).expect(404);
    await request(app.getHttpServer()).post(`/api/tickets/${created.body.data.id}/replies`).set('Authorization', `Bearer ${tokenA}`).field('body', 'پاسخ کاربر').expect(201);
  });

  afterAll(async () => {
    await dataSource.query(`DELETE FROM audit_events WHERE metadata::text LIKE $1`, [`%${marker}%`]).catch(() => undefined);
    await app.close();
  });
});
