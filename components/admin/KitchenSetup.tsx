import Link from "next/link";
import { setupTasks } from "@/lib/kitchen/workflows";
export async function KitchenSetup() {
  const tasks = await setupTasks();
  const links = [
    {
      count: tasks.recipes,
      label: "Dishes needing a recipe",
      href: "/admin/menu?filter=Missing+recipe",
      action: "Set recipe quantities",
    },
    {
      count: tasks.counts,
      label: "Ingredients awaiting a count",
      href: "/admin/inventory?filter=Needs+count",
      action: "Enter opening stock",
    },
    {
      count: tasks.targets,
      label: "Ingredients without a restock target",
      href: "/admin/inventory?filter=Set+target",
      action: "Set stock targets",
    },
  ].filter((item) => item.count > 0);
  if (!links.length) return null;
  return (
    <section className="office-group setup-tasks">
      <h2>Kitchen setup</h2>
      {links.map((task) => (
        <Link key={task.href} className="workflow-row" href={task.href}>
          <span>
            <strong>{task.count}</strong> {task.label}
          </span>
          <span>{task.action} →</span>
        </Link>
      ))}
    </section>
  );
}
