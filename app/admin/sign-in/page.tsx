import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { currentStaff, prototypeMode } from "@/lib/kitchen/auth";
import { ActionForm } from "@/components/admin/ActionForm";
import { enterPrototype, signIn } from "../auth-actions";
export default async function Login() {
  if (await currentStaff()) redirect("/admin");
  return (
    <div className="office-login">
      <div className="login-photo">
        <Image
          src="/images/serving-hero.jpg"
          alt=""
          priority
          fill
          sizes="50vw"
          className="object-cover"
        />
        <span>
          Good Old Days
          <br />
          <small>by Jason’s Kitchen</small>
        </span>
      </div>
      <div className="login-sheet">
        <Link href="/">← Back to website</Link>
        <p className="office-kicker">Good Old Days · Staff workspace</p>
        <h1>Kitchen office</h1>
        <p>
          {prototypeMode()
            ? "Explore the shared kitchen prototype. Use sample data only."
            : "Sign in to manage the kitchen."}
        </p>
        {prototypeMode() && process.env.DATABASE_URL ? (
          <ActionForm action={enterPrototype} label="Log in" />
        ) : process.env.DATABASE_URL ? (
          <ActionForm action={signIn} label="Sign in">
            <label>
              Email
              <input
                type="email"
                name="email"
                required
                autoComplete="username"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
              />
            </label>
          </ActionForm>
        ) : (
          <p>Staff access opens once the kitchen database is connected.</p>
        )}
      </div>
    </div>
  );
}
