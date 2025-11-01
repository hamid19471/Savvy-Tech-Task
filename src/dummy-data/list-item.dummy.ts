// src/dummy-data/todos.dummy.ts

import type { ListItemType } from "../types/list-item.type";

export const DummyListItems: ListItemType[] = [
  {
    id: "1",
    title: "Learn React",
    subtitle: "Study useState and useEffect hooks",
    createdAt: "2025/10/20 14:30",
  },
  {
    id: "2",
    title: "Buy Groceries",
    subtitle: "Milk, eggs, bread, rice",
    createdAt: "2025/10/21 09:15",
  },
  {
    id: "3",
    title: "Call Client",
    subtitle: "Follow up on order #456",
    createdAt: "2025/10/22 11:45",
  },
  {
    id: "4",
    title: "Practice TypeScript",
    subtitle: "Focus on generics and interfaces",
    createdAt: "2025/10/23 17:20",
  },
  {
    id: "5",
    title: "Workout",
    subtitle: "Morning jog and stretching exercises",
    createdAt: "2025/10/24 07:00",
  },
];
