import { useState, type CSSProperties } from "react";
import { DragDropContext, Draggable, Droppable, type DropResult } from "@hello-pangea/dnd";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";
import { useKanban } from "../../../hooks/useKanban";

type Person = { id: string; avatar: string; name: string; role: string };

const PERSON_BIO =
  "Disrupt pork belly poutine, asymmetrical tousled succulents selfies. You probably haven't heard of them tattooed master cleanse live-edge keffiyeh.";

// Simple board: one list laid out as a 3-column grid.
const simpleBoxes = ["primary", "success", "warning", "danger", "info", "dark"].map((tone) => ({
  id: `box-${tone}`,
  className: `p-5 bg-${tone} rounded-lg text-white`,
}));

const person = (id: string, avatar: number, name: string, role: string): Person => ({
  id,
  avatar: `assets/img/avatar/avatar-${String(avatar).padStart(2, "0")}.jpg`,
  name,
  role,
});

const initialPeople = {
  "company-list-left": [
    person("person-1", 1, "Luoise K. Bond", "Founder & CEO"),
    person("person-2", 2, "James M. Short", "Software Engineer"),
    person("person-3", 3, "Susan J. Sander", "Web Designer"),
  ],
  "company-list-right": [
    person("person-4", 4, "Dennis N. Cloutier", "Web Developer"),
    person("person-5", 5, "Gabriel J. Snyder", "Business Analyst"),
    person("person-6", 6, "Louie C. Mason", "Human Resources"),
  ],
};

const initialHandlePeople = {
  "handle-dragula-left": [
    person("handle-1", 7, "Luoise K. Bond", "Founder & CEO"),
    person("handle-2", 8, "Dennis N. Cloutier", "Software Engineer"),
    person("handle-3", 9, "Susan J. Sander", "Web Designer"),
  ],
  "handle-dragula-right": [
    person("handle-4", 10, "Gabriel J. Snyder", "Web Developer"),
    person("handle-5", 12, "James M. Short", "Business Analyst"),
    person("handle-6", 13, "Louie C. Mason", "Human Resources"),
  ],
};

type Lists = Record<string, Person[]>;

// Reorders within a list or moves between lists, like dragula's containers.
const moveBetweenLists = <T extends Lists>(lists: T, { source, destination }: DropResult): T => {
  if (!destination) return lists;
  const next: Lists = { ...lists };
  const from = [...next[source.droppableId]];
  const [moved] = from.splice(source.index, 1);
  next[source.droppableId] = from;
  const to = source.droppableId === destination.droppableId ? from : [...next[destination.droppableId]];
  to.splice(destination.index, 0, moved);
  next[destination.droppableId] = to;
  return next as T;
};

// The dragged card lifts with a shadow while @hello-pangea/dnd moves it (keeping its transform).
const dragStyle = (style: CSSProperties | undefined, isDragging: boolean): CSSProperties | undefined =>
  isDragging ? { ...style, boxShadow: "var(--shadow-lg)" } : style;

const UiDragula = () => {
  const simpleBoard = useKanban([{ stage: "simple", cards: simpleBoxes }], { layout: "grid" });
  const [people, setPeople] = useState(initialPeople);
  const [handlePeople, setHandlePeople] = useState(initialHandlePeople);
  const left = people["company-list-left"];
  const right = people["company-list-right"];
  const handleLeft = handlePeople["handle-dragula-left"];
  const handleRight = handlePeople["handle-dragula-right"];

  const onPeopleDragEnd = (result: DropResult) => setPeople((lists) => moveBetweenLists(lists, result));
  const onHandleDragEnd = (result: DropResult) => setHandlePeople((lists) => moveBetweenLists(lists, result));

  return (
    <>
      <Breadcrumb title="درگ و رهاکردن" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 gap-6">
            <PreviewCodeToggle
              title="Simple Drag and Drop Example"
              contentClassName="grid grid-cols-1 xl:grid-cols-3 gap-6"
              codeMaxHeightClassName="max-h-[400px]"
              code={`
    <div class="preview-content grid grid-cols-1 xl:grid-cols-3 gap-6" id="simple-dragula" data-plugin="dragula">
        <div class="p-5 bg-primary rounded-lg text-white">
            <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <p>Someone famous in <em>عنوان منبع</em></p> 
        </div>
        <div class="p-5 bg-success rounded-lg text-white">
            <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <p>Someone famous in <em>عنوان منبع</em></p> 
        </div>
        <div class="p-5 bg-warning rounded-lg text-white">
            <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <p>Someone famous in <em>عنوان منبع</em></p> 
        </div>
        <div class="p-5 bg-danger rounded-lg text-white">
            <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <p>Someone famous in <em>عنوان منبع</em></p> 
        </div>
        <div class="p-5 bg-info rounded-lg text-white">
            <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <p>Someone famous in <em>عنوان منبع</em></p> 
        </div>
        <div class="p-5 bg-dark rounded-lg text-white">
            <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
            <p>Someone famous in <em>عنوان منبع</em></p> 
        </div>
    </div>
    `}
              contentProps={{ id: "simple-dragula", ...simpleBoard.getListProps("simple") }}
            >
              {simpleBoard.columns[0].cards.map((box) => (
                <div
                  key={box.id}
                  {...simpleBoard.getCardProps(box)}
                  className={box.className}
                  style={simpleBoard.isDragging(box.id) ? { opacity: 0.2 } : undefined}
                >
                  <p className="mb-4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.
                  </p>
                  <p>
                    Someone famous in <em>عنوان منبع</em>
                  </p>
                </div>
              ))}
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Move stuff between containers"
              titleAs="h3"
              contentClassName="grid grid-cols-1 xl:grid-cols-2 gap-6"
              codeMaxHeightClassName="max-h-[400px]"
              code={`
    <div class="preview-content grid grid-cols-1 xl:grid-cols-2 gap-6" data-plugin="dragula" data-containers='["company-list-left", "company-list-right"]'>
        <div class="col-span-1 p-5 bg-light rounded-lg">
            <h5>Part 1</h5>
            <div class="flex flex-col gap-4 mt-8" id="company-list-left">
                <div class="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white">
                    <img src="assets/img/avatar/avatar-01.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                    <div>
                        <h5 class="text-[16px] mb-1">Luoise K. Bond</h5>
                        <p class="text-xs mb-3">Founder & CEO</p>
                        <em class="text-xs">Disrupt pork belly poutine, asymmetrical tousled succulents selfies. You probably haven't heard of them tattooed master cleanse live-edge keffiyeh.</em>
                    </div>
                </div>
                <div class="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white">
                    <img src="assets/img/avatar/avatar-02.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                    <div>
                        <h5 class="text-[16px] mb-1">James M. Short</h5>
                        <p class="text-xs mb-3">Software Engineer</p>
                        <em class="text-xs">Disrupt pork belly poutine, asymmetrical tousled succulents selfies. You probably haven't heard of them tattooed master cleanse live-edge keffiyeh.</em>
                    </div>
                </div>
                <div class="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white">
                    <img src="assets/img/avatar/avatar-03.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                    <div>
                        <h5 class="text-[16px] mb-1">Susan J. Sander</h5>
                        <p class="text-xs mb-3">Web Designer</p>
                        <em class="text-xs">Disrupt pork belly poutine, asymmetrical tousled succulents selfies. You probably haven't heard of them tattooed master cleanse live-edge keffiyeh.</em>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-span-1 p-5 bg-light rounded-lg">
            <h5>Part 2</h5>
            <div class="flex flex-col gap-4 mt-8" id="company-list-right">
                <div class="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white">
                    <img src="assets/img/avatar/avatar-04.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                    <div>
                        <h5 class="text-[16px] mb-1">Dennis N. Cloutier</h5>
                        <p class="text-xs mb-3">Web Developer</p>
                        <em class="text-xs">Disrupt pork belly poutine, asymmetrical tousled succulents selfies. You probably haven't heard of them tattooed master cleanse live-edge keffiyeh.</em>
                    </div>
                </div>
                <div class="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white">
                    <img src="assets/img/avatar/avatar-05.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                    <div>
                        <h5 class="text-[16px] mb-1">Gabriel J. Snyder</h5>
                        <p class="text-xs mb-3">Business Analyst</p>
                        <em class="text-xs">Disrupt pork belly poutine, asymmetrical tousled succulents selfies. You probably haven't heard of them tattooed master cleanse live-edge keffiyeh.</em>
                    </div>
                </div>
                <div class="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white">
                    <img src="assets/img/avatar/avatar-06.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                    <div>
                        <h5 class="text-[16px] mb-1">Louie C. Mason</h5>
                        <p class="text-xs mb-3">Human Resources</p>
                        <em class="text-xs">Disrupt pork belly poutine, asymmetrical tousled succulents selfies. You probably haven't heard of them tattooed master cleanse live-edge keffiyeh.</em>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `}
            >
              <DragDropContext onDragEnd={onPeopleDragEnd}>
                <div className="col-span-1 p-5 bg-light rounded-lg">
                  <h4 className="text-gray-900 text-lg font-bold mb-0">Part 1</h4>
                  <Droppable droppableId="company-list-left">
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="flex flex-col gap-4 mt-8"
                        id="company-list-left"
                      >
                        {left.map((person, index) => (
                          <Draggable key={person.id} draggableId={person.id} index={index}>
                            {(drag, snapshot) => (
                              <div
                                ref={drag.innerRef}
                                {...drag.draggableProps}
                                {...drag.dragHandleProps}
                                className="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white"
                                style={dragStyle(drag.draggableProps.style, snapshot.isDragging)}
                              >
                                <ImageWithBasePath
                                  src={person.avatar}
                                  className="size-10 rounded-full border border-border-color"
                                  alt="user-image"
                                />
                                <div>
                                  <h5 className="text-[16px] mb-1">{person.name}</h5>
                                  <p className="text-xs mb-3">{person.role}</p>
                                  <em className="text-xs">{PERSON_BIO}</em>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
                <div className="col-span-1 p-5 bg-light rounded-lg">
                  <h5>Part 2</h5>
                  <Droppable droppableId="company-list-right">
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="flex flex-col gap-4 mt-8"
                        id="company-list-right"
                      >
                        {right.map((person, index) => (
                          <Draggable key={person.id} draggableId={person.id} index={index}>
                            {(drag, snapshot) => (
                              <div
                                ref={drag.innerRef}
                                {...drag.draggableProps}
                                {...drag.dragHandleProps}
                                className="flex sm:flex-row flex-col items-start gap-3 p-4 border border-border-color rounded-lg bg-white"
                                style={dragStyle(drag.draggableProps.style, snapshot.isDragging)}
                              >
                                <ImageWithBasePath
                                  src={person.avatar}
                                  className="size-10 rounded-full border border-border-color"
                                  alt="user-image"
                                />
                                <div>
                                  <h5 className="text-[16px] mb-1">{person.name}</h5>
                                  <p className="text-xs mb-3">{person.role}</p>
                                  <em className="text-xs">{PERSON_BIO}</em>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              </DragDropContext>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Move stuff between containers using handle"
              titleAs="h5"
              titleClassName=""
              contentClassName="grid grid-cols-1 xl:grid-cols-2 gap-6"
              codeMaxHeightClassName="max-h-[400px]"
              code={`
    <div class="preview-content grid grid-cols-1 xl:grid-cols-2 gap-6" data-plugin="dragula" data-containers='["handle-dragula-left", "handle-dragula-right"]' data-handleClass="dragula-handle">
        <div class="col-span-1 p-5 bg-light rounded-lg">
            <h5>Part 1</h5>
            <div class="flex flex-col gap-4 mt-8" id="handle-dragula-left">
                <div class="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white">
                    <div class="flex items-center gap-2">
                        <img src="assets/img/avatar/avatar-07.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                        <div>
                            <h5 class="text-[16px]">Luoise K. Bond</h5>
                            <p class="text-xs">Founder & CEO</p>
                        </div>
                    </div>
                    <i class="icon icon-move cursor-move dragula-handle"></i>
                </div>
                <div class="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white">
                    <div class="flex items-center gap-2">
                        <img src="assets/img/avatar/avatar-08.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                        <div>
                            <h5 class="text-[16px]">Dennis N. Cloutier</h5>
                            <p class="text-xs">Software Engineer</p>
                        </div>
                    </div>
                    <i class="icon icon-move cursor-move dragula-handle"></i>
                </div>
                <div class="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white">
                    <div class="flex items-center gap-2">
                        <img src="assets/img/avatar/avatar-09.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                        <div>
                            <h5 class="text-[16px]">Susan J. Sander</h5>
                            <p class="text-xs">Web Designer</p>
                        </div>
                    </div>
                    <i class="icon icon-move cursor-move dragula-handle"></i>
                </div> 
            </div>
        </div>
        <div class="col-span-1 p-5 bg-light rounded-lg">
            <h5>Part 2</h5>
            <div class="flex flex-col gap-4 mt-8" id="handle-dragula-right">
                <div class="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white">
                    <div class="flex items-center gap-2">
                        <img src="assets/img/avatar/avatar-10.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                        <div>
                            <h5 class="text-[16px]">Gabriel J. Snyder</h5>
                            <p class="text-xs">Web Developer</p>
                        </div>
                    </div>
                    <i class="icon icon-move cursor-move dragula-handle"></i>
                </div>
                <div class="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white">
                    <div class="flex items-center gap-2">
                        <img src="assets/img/avatar/avatar-12.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                        <div>
                            <h5 class="text-[16px]">James M. Short</h5>
                            <p class="text-xs">Business Analyst</p>
                        </div>
                    </div>
                    <i class="icon icon-move cursor-move dragula-handle"></i>
                </div>
                <div class="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white">
                    <div class="flex items-center gap-2">
                        <img src="assets/img/avatar/avatar-13.jpg" class="size-10 rounded-full border border-border-color" alt="user-image">
                        <div>
                            <h5 class="text-[16px]">Louie C. Mason</h5>
                            <p class="text-xs">Human Resources</p>
                        </div>
                    </div>
                    <i class="icon icon-move cursor-move dragula-handle"></i>
                </div> 
            </div>
        </div>
    </div>
    `}
            >
              <DragDropContext onDragEnd={onHandleDragEnd}>
                <div className="col-span-1 p-5 bg-light rounded-lg">
                  <h5>Part 1</h5>
                  <Droppable droppableId="handle-dragula-left">
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="flex flex-col gap-4 mt-8"
                        id="handle-dragula-left"
                      >
                        {handleLeft.map((person, index) => (
                          <Draggable key={person.id} draggableId={person.id} index={index}>
                            {(drag, snapshot) => (
                              <div
                                ref={drag.innerRef}
                                {...drag.draggableProps}
                                className="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white"
                                style={dragStyle(drag.draggableProps.style, snapshot.isDragging)}
                              >
                                <div className="flex flex-wrap items-center gap-2">
                                  <ImageWithBasePath
                                    src={person.avatar}
                                    className="size-10 rounded-full border border-border-color"
                                    alt="user-image"
                                  />
                                  <div>
                                    <h5 className="text-[16px]">{person.name}</h5>
                                    <p className="text-xs">{person.role}</p>
                                  </div>
                                </div>
                                <i
                                  {...drag.dragHandleProps}
                                  aria-label={`Move ${person.name}`}
                                  className="icon icon-move cursor-move dragula-handle"
                                />
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
                <div className="col-span-1 p-5 bg-light rounded-lg">
                  <h5>Part 2</h5>
                  <Droppable droppableId="handle-dragula-right">
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="flex flex-col gap-4 mt-8"
                        id="handle-dragula-right"
                      >
                        {handleRight.map((person, index) => (
                          <Draggable key={person.id} draggableId={person.id} index={index}>
                            {(drag, snapshot) => (
                              <div
                                ref={drag.innerRef}
                                {...drag.draggableProps}
                                className="flex items-center justify-between p-4 border border-border-color rounded-lg bg-white"
                                style={dragStyle(drag.draggableProps.style, snapshot.isDragging)}
                              >
                                <div className="flex flex-wrap items-center gap-2">
                                  <ImageWithBasePath
                                    src={person.avatar}
                                    className="size-10 rounded-full border border-border-color"
                                    alt="user-image"
                                  />
                                  <div>
                                    <h5 className="text-[16px]">{person.name}</h5>
                                    <p className="text-xs">{person.role}</p>
                                  </div>
                                </div>
                                <i
                                  {...drag.dragHandleProps}
                                  aria-label={`Move ${person.name}`}
                                  className="icon icon-move cursor-move dragula-handle"
                                />
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              </DragDropContext>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiDragula;
