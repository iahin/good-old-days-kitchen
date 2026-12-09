import { notFound } from "next/navigation";
import { database } from "@/lib/kitchen/db";
import type { MenuItem, DishCopy } from "@/lib/kitchen/model";
import { starterRecipes } from "@/lib/kitchen/starter-recipes";
import { PhotoPicker } from "./PhotoPicker";
import { LinesEditor } from "./LinesEditor";
import { Field, Group, Select } from "./RecordFields";
import { Editor } from "./Editor";

function CopyFields({ lang, copy }: { lang: string; copy?: DishCopy }) {
  return (
    <>
      <Field
        name={lang + "_name"}
        label="Dish name"
        value={copy?.name}
        required={lang === "en"}
      />
      <Field
        name={lang + "_tag"}
        label="Photo label"
        value={copy?.tag}
        required={lang === "en"}
      />
      <label className="wide">
        Description
        <textarea
          name={lang + "_desc"}
          defaultValue={copy?.desc}
          required={lang === "en"}
        />
      </label>
    </>
  );
}
export async function MenuEditor({
  id,
  order,
}: {
  id: string | null;
  order?: string;
}) {
  const sql = database();
  const [items, ingredients, recipe] = await Promise.all([
    id
      ? sql<
          MenuItem[]
        >`select * from kitchen.menu where id=${id} and deleted_at is null`
      : [],
    sql<
      { id: number; name: string; ingredient: string }[]
    >`select id,name as ingredient,name||' ('||unit||')' as name from kitchen.ingredients where deleted_at is null order by name`,
    id
      ? sql<
          { id: number; qty: number }[]
        >`select ingredient_id as id,qty::float8 as qty from kitchen.recipe where menu_id=${id} order by ingredient_id`
      : [],
  ]);
  const item = items[0];
  if (id && !item) notFound();
  return (
    <Editor
      parent={
        order
          ? { id: order, label: "Order", href: "/admin/orders/" + order }
          : undefined
      }
      section="menu"
      id={id}
      version={item?.version}
      title={item?.copy.en.name}
    >
      <Group title="Dish details">
        <CopyFields lang="en" copy={item?.copy.en} />
        <Select
          name="category"
          label="Menu section"
          value={item?.category ?? "mains"}
          options={[
            { id: "mains", name: "Mains" },
            { id: "sides", name: "Sides" },
          ]}
        />
        <Field
          name="price"
          label="Price in PHP (blank for quote)"
          type="number"
          min="0"
          step=".01"
          value={item?.price_cents == null ? "" : item.price_cents / 100}
        />
        <label className="office-check">
          <input
            type="checkbox"
            name="published"
            defaultChecked={item?.published}
          />{" "}
          Published on website
        </label>
      </Group>
      <PhotoPicker initial={item?.image ?? ""} />
      <section className="office-group">
        <h2>Translations</h2>
        <p>English is shown for languages left blank.</p>
        {(["tl", "pam"] as const).map((lang) => (
          <details key={lang}>
            <summary>{lang === "tl" ? "Tagalog" : "Kapampangan"}</summary>
            <div className="office-fields">
              <CopyFields lang={lang} copy={item?.copy[lang]} />
            </div>
          </details>
        ))}
      </section>
      <LinesEditor
        name="items"
        options={ingredients}
        initial={recipe}
        suggested={ingredients
          .filter(
            (i) => item && starterRecipes[item.id]?.includes(i.ingredient),
          )
          .map((i) => i.id)}
        recipe
      />
    </Editor>
  );
}
