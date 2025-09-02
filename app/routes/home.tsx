import type { Route } from "./+types/home";
import TodoList from "~/to-do-list/TodoList";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Meu to-do-list" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <TodoList />;
}
