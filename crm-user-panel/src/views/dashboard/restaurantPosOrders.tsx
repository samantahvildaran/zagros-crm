import ImageWithBasePath from "../../components/image-with-base-path";
import type { KanbanColumn } from "../../hooks/useKanban";
import type { PosOrder } from "./modal/restaurantPosModal";

// Live Orders board, card markup.
export const posOrderColumns: KanbanColumn<PosOrder>[] = [
  {
    stage: "new",
    cards: [
      {
        id: "4821",
        location: "T-12",
        timer: "0:41",
        timerClass: "badge-neutral",
        items: "2× Margherita, 1× Caesar Salad",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4821 · T-12</span>
              <span className="badge-soft badge-neutral !text-[9.5px]">0:41</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">2× Margherita, 1× Caesar Salad</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-03.jpg"
                className="size-6 rounded-full object-cover"
                alt="RK"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">حضوری</span>
            </div>
          </>
        ),
      },
      {
        id: "4822",
        location: "T-05",
        timer: "0:12",
        timerClass: "badge-neutral",
        items: "1× Ribeye 12oz, 1× Mash",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4822 · T-05</span>
              <span className="badge-soft badge-neutral !text-[9.5px]">0:12</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">1× Ribeye 12oz, 1× Mash</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-08.jpg"
                className="size-6 rounded-full object-cover"
                alt="MS"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">حضوری</span>
            </div>
          </>
        ),
      },
      {
        id: "4823",
        location: "Online",
        timer: "0:03",
        timerClass: "badge-neutral",
        items: "1× Pad Thai, 1× Spring Rolls",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4823 · Online</span>
              <span className="badge-soft badge-neutral !text-[9.5px]">0:03</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">1× Pad Thai, 1× Spring Rolls</p>
            <div className="flex items-center justify-between mt-2.5">
              <span className="grid place-items-center size-6 rounded-full badge-solid-accent">
                <i className="icon-bike text-[11px]" />
              </span>
              <span className="badge-soft badge-neutral !text-[9.5px]">DoorDash-style</span>
            </div>
          </>
        ),
      },
      {
        id: "4824",
        location: "T-17",
        timer: "0:01",
        timerClass: "badge-neutral",
        items: "1× Heirloom Tomato Burrata, 2× Sparkling Water",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4824 · T-17</span>
              <span className="badge-soft badge-neutral !text-[9.5px]">0:01</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
              1× Heirloom Tomato Burrata, 2× Sparkling Water
            </p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-16.jpg"
                className="size-6 rounded-full object-cover"
                alt="AT"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">حضوری</span>
            </div>
          </>
        ),
      },
    ],
  },
  {
    stage: "preparing",
    cards: [
      {
        id: "4816",
        location: "T-08",
        timer: "6:52",
        timerClass: "badge-warning",
        items: "2× Grilled Salmon, 2× Iced Tea",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4816 · T-08</span>
              <span className="badge-soft badge-warning !text-[9.5px]">6:52</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">2× Grilled Salmon, 2× Iced Tea</p>
            <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-55_background-color-warning-500" />
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-6 rounded-full object-cover"
                alt="DP"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">حضوری</span>
            </div>
          </>
        ),
      },
      {
        id: "4809",
        location: "T-02",
        timer: "14:20",
        timerClass: "badge-danger",
        items: "3× Lamb Chops, 1× Risotto",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer bg-[var(--surface-raised)] [border:1px_solid_var(--color-danger-500)]",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4809 · T-02</span>
              <span className="badge-soft badge-danger !text-[9.5px]">
                <i className="icon-flame text-[9px]" />
                14:20
              </span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">3× Lamb Chops, 1× Risotto</p>
            <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-92_background-color-danger-500" />
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-16.jpg"
                className="size-6 rounded-full object-cover"
                alt="AT"
              />
              <span className="badge-soft badge-danger !text-[9.5px]">Running late</span>
            </div>
          </>
        ),
      },
      {
        id: "4818",
        location: "T-14",
        timer: "5:10",
        timerClass: "badge-warning",
        items: "1× Truffle Pasta, 1× Bruschetta",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4818 · T-14</span>
              <span className="badge-soft badge-warning !text-[9.5px]">5:10</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">1× Truffle Pasta, 1× Bruschetta</p>
            <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-40_background-color-warning-500" />
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-03.jpg"
                className="size-6 rounded-full object-cover"
                alt="RK"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">حضوری</span>
            </div>
          </>
        ),
      },
    ],
  },
  {
    stage: "ready",
    cards: [
      {
        id: "4801",
        location: "T-11",
        timer: "Ready",
        timerClass: "badge-success",
        items: "2× Cheeseburger, 2× Fries",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4801 · T-11</span>
              <span className="badge-soft badge-success !text-[9.5px]">
                <i className="icon-check text-[9px]" />
                آماده
              </span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">2× Cheeseburger, 2× Fries</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-19.jpg"
                className="size-6 rounded-full object-cover"
                alt="LM"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">Awaiting expo</span>
            </div>
          </>
        ),
      },
      {
        id: "4804",
        location: "Online",
        timer: "Ready",
        timerClass: "badge-success",
        items: "1× Butter Chicken, 2× Naan",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4804 · Online</span>
              <span className="badge-soft badge-success !text-[9.5px]">
                <i className="icon-check text-[9px]" />
                آماده
              </span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">1× Butter Chicken, 2× Naan</p>
            <div className="flex items-center justify-between mt-2.5">
              <span className="grid place-items-center size-6 rounded-full badge-solid-primary">
                <i className="icon-car text-[11px]" />
              </span>
              <span className="badge-soft badge-neutral !text-[9.5px]">UberEats-style</span>
            </div>
          </>
        ),
      },
      {
        id: "4797",
        location: "T-17",
        timer: "Ready",
        timerClass: "badge-success",
        items: "1× Heirloom Tomato Burrata",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4797 · T-17</span>
              <span className="badge-soft badge-success !text-[9.5px]">
                <i className="icon-check text-[9px]" />
                آماده
              </span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">1× Heirloom Tomato Burrata</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-16.jpg"
                className="size-6 rounded-full object-cover"
                alt="AT"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">Awaiting expo</span>
            </div>
          </>
        ),
      },
      {
        id: "4799",
        location: "T-04",
        timer: "Ready",
        timerClass: "badge-success",
        items: "2× Cobb Salad, 1× Iced Tea",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px]">#4799 · T-04</span>
              <span className="badge-soft badge-success !text-[9.5px]">
                <i className="icon-check text-[9px]" />
                آماده
              </span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-secondary">2× Cobb Salad, 1× Iced Tea</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-6 rounded-full object-cover"
                alt="DP"
              />
              <span className="badge-soft badge-neutral !text-[9.5px]">حضوری</span>
            </div>
          </>
        ),
      },
    ],
  },
  {
    stage: "served",
    cards: [
      {
        id: "4790",
        location: "T-06",
        timer: "Served",
        timerClass: "badge-primary",
        items: "1× Poke Bowl, 1× Lemonade",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer opacity-80 u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px] line-through u-color-text-tertiary">
                #4790 · T-06
              </span>
              <span className="badge-soft badge-primary !text-[9.5px]">سرو‌شده</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">1× Poke Bowl, 1× Lemonade</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-08.jpg"
                className="size-6 rounded-full object-cover"
                alt="MS"
              />
              <span className="text-[10.5px] u-color-text-tertiary">Bill printed</span>
            </div>
          </>
        ),
      },
      {
        id: "4788",
        location: "T-01",
        timer: "Served",
        timerClass: "badge-primary",
        items: "2× Espresso, 1× Tiramisu",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer opacity-80 u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px] line-through u-color-text-tertiary">
                #4788 · T-01
              </span>
              <span className="badge-soft badge-primary !text-[9.5px]">سرو‌شده</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">2× Espresso, 1× Tiramisu</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-6 rounded-full object-cover"
                alt="DP"
              />
              <span className="text-[10.5px] u-color-text-tertiary">پرداخت‌شده</span>
            </div>
          </>
        ),
      },
      {
        id: "4783",
        location: "T-03",
        timer: "Served",
        timerClass: "badge-primary",
        items: "1× Ribeye 12oz, 1× Malbec",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer opacity-80 u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px] line-through u-color-text-tertiary">
                #4783 · T-03
              </span>
              <span className="badge-soft badge-primary !text-[9.5px]">سرو‌شده</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">1× Ribeye 12oz, 1× Malbec</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-03.jpg"
                className="size-6 rounded-full object-cover"
                alt="RK"
              />
              <span className="text-[10.5px] u-color-text-tertiary">Bill printed</span>
            </div>
          </>
        ),
      },
      {
        id: "4780",
        location: "T-16",
        timer: "Served",
        timerClass: "badge-primary",
        items: "2× Pad Thai, 1× Spring Rolls",
        className:
          "kanban-card rounded-xl p-3 cursor-pointer opacity-80 u-background-surface-raised_border-1px-solid-border-subtle",
        content: (
          <>
            <div className="flex items-start justify-between gap-2">
              <span className="font-display font-bold text-[13px] line-through u-color-text-tertiary">
                #4780 · T-16
              </span>
              <span className="badge-soft badge-primary !text-[9.5px]">سرو‌شده</span>
            </div>
            <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">2× Pad Thai, 1× Spring Rolls</p>
            <div className="flex items-center justify-between mt-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-08.jpg"
                className="size-6 rounded-full object-cover"
                alt="MS"
              />
              <span className="text-[10.5px] u-color-text-tertiary">پرداخت‌شده</span>
            </div>
          </>
        ),
      },
    ],
  },
];
