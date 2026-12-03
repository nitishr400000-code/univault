import { buttonVariants } from "@univault/ui/components/button";
import Link from "next/link";

import ProfileNameForm from "@/components/profile-name-form";
import { requireSession } from "@/lib/require-session";

const DashboardPage = async () => {
  const session = await requireSession();

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="flex items-center justify-between gap-4">
        <p>Welcome {session.user.name}</p>
        <Link className={buttonVariants({ variant: "outline" })} href="/items">
          Search found items
        </Link>
        {session.user.role === "system_admin" && (
          <Link
            className={buttonVariants({ variant: "outline" })}
            href="/admin/users"
          >
            Manage users
          </Link>
        )}
        {(session.user.role === "student" || session.user.role === "staff") && (
          <>
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/items/new"
            >
              Post found item
            </Link>
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/my-claims"
            >
              My claims
            </Link>
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/my-posts"
            >
              My posts
            </Link>
          </>
        )}
        {session.user.emailVerified && session.user.role === "staff" && (
          <>
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/staff/review"
            >
              Review claims
            </Link>
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/staff/claimed"
            >
              Claimed items
            </Link>
          </>
        )}
      </div>
      <section className="grid gap-4 p-4">
        <h2 className="font-medium">Profile</h2>
        <ProfileNameForm name={session.user.name} />
      </section>
    </div>
  );
};

export default DashboardPage;
