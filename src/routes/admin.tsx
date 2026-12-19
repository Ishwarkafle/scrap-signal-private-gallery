import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { initAdminDashboard } from "@/legacy/js/admin-dashboard";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin · Auto Scrap Removal" },
      { name: "description", content: "Enquiry dashboard for Auto Scrap Removal staff." },
      { property: "og:title", content: "Admin · Auto Scrap Removal" },
      { property: "og:description", content: "Enquiry dashboard for Auto Scrap Removal staff." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  ssr: false,
  component: AdminPage,
});

function AdminPage() {
  useEffect(() => {
    document.body.classList.add("admin");
    let cleanup: (() => void) | undefined;
    try {
      cleanup = initAdminDashboard();
    } catch (error) {
      // Keep the sign-in screen visible if the backend configuration is missing
      // instead of leaving both the login and dashboard views hidden.
      const login = document.getElementById("login-view");
      const message = document.getElementById("login-error");
      if (login) login.hidden = false;
      if (message) {
        message.textContent = error instanceof Error
          ? error.message
          : "The admin service could not start. Check the Supabase environment variables.";
        message.hidden = false;
      }
    }
    return () => {
      cleanup?.();
      document.body.classList.remove("admin");
    };
  }, []);

  return (
    <>
      
  <main id="login-view" className="login" hidden>
        <form id="login-form" className="login__card" noValidate>
          <h1 className="login__title" id="login-title">Admin sign in</h1>
          <p className="login__lead">Auto Scrap Removal enquiry dashboard. Authorised staff only.</p>
          <p className="a-muted" id="signup-help" hidden>First time here? Use the email the business owner registered for you, choose a password, then verify your email from the link we send.</p>
          <div className="a-field" id="email-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="username" required />
          </div>
          <div className="a-field" id="password-field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required minLength={8} />
          </div>
          <p className="a-error" id="login-error" role="alert" hidden></p>
          <p className="a-muted" id="login-info" role="status" hidden></p>
          <button className="a-btn a-btn--primary" id="login-btn" type="submit">Sign in</button>
          <p className="a-inline">
            <button type="button" className="a-link" id="mode-signup">First time? Create your password</button>
            <button type="button" className="a-link" id="mode-forgot">Forgot password?</button>
            <button type="button" className="a-link" id="mode-signin" hidden>Back to sign in</button>
          </p>
        </form>
      </main>

  
  <div id="app-view" hidden>
    <header className="a-header">
      <div className="a-header__inner">
        <a className="a-brand" href="/admin">Auto Scrap Removal <span>Admin</span></a>
        <nav className="a-tabs" aria-label="Sections">
          <button type="button" className="a-tab" data-tab="enquiries" aria-current="page">Enquiries</button>
          <button type="button" className="a-tab" data-tab="audit">Activity log</button>
        </nav>
        <div className="a-user">
          <span id="user-label" className="a-user__label"></span>
          <button type="button" className="a-btn" id="change-password-btn">Change password</button>
          <button type="button" className="a-btn" id="logout-btn">Sign out</button>
        </div>
      </div>
    </header>

    <main className="a-main" id="main">
      <p className="a-banner" id="banner" role="alert" hidden></p>

      <section id="tab-enquiries" aria-labelledby="enq-title">
        <h1 id="enq-title" className="a-title">Enquiries</h1>

        <ul className="a-stats" id="stats" aria-label="Enquiries by status"></ul>

        <form className="a-toolbar" id="filters" role="search">
          <div className="a-field a-field--grow">
            <label htmlFor="search">Search</label>
            <input id="search" type="search" placeholder="Reference, name, email, phone, vehicle, postal code" maxLength={100} />
          </div>
          <div className="a-field">
            <label htmlFor="status-filter">Status</label>
            <select id="status-filter"><option value="">All statuses</option></select>
          </div>
          <button type="button" className="a-btn" id="export-btn">Export CSV</button>
        </form>

        <p className="a-live" id="list-status" role="status" aria-live="polite"></p>
        <div className="a-tablewrap">
          <table className="a-table">
            <caption className="visually-hidden">Customer enquiries, newest first</caption>
            <thead>
              <tr><th scope="col">Reference</th><th scope="col">Received</th><th scope="col">Customer</th><th scope="col">Vehicle</th><th scope="col">Service</th><th scope="col">City</th><th scope="col">Status</th><th scope="col"><span className="visually-hidden">Open</span></th></tr>
            </thead>
            <tbody id="rows"></tbody>
          </table>
        </div>
        <nav className="a-pager" aria-label="Pagination">
          <button type="button" className="a-btn" id="prev-page">Previous</button>
          <span id="page-label"></span>
          <button type="button" className="a-btn" id="next-page">Next</button>
        </nav>
      </section>

      <section id="tab-audit" aria-labelledby="audit-title" hidden>
        <h1 id="audit-title" className="a-title">Activity log</h1>
        <p className="a-muted">The 100 most recent actions. Customer details are never written to this log.</p>
        <div className="a-tablewrap">
          <table className="a-table">
            <caption className="visually-hidden">Recent admin activity</caption>
            <thead><tr><th scope="col">When</th><th scope="col">Who</th><th scope="col">Action</th><th scope="col">Item</th><th scope="col">Detail</th></tr></thead>
            <tbody id="audit-rows"></tbody>
          </table>
        </div>
      </section>
    </main>

    
    <dialog id="detail" className="a-dialog" aria-labelledby="detail-title">
      <div className="a-dialog__head">
        <h2 id="detail-title" className="a-dialog__title"></h2>
        <button type="button" className="a-btn" id="detail-close">Close</button>
      </div>
      <div className="a-dialog__body" id="detail-body"></div>
    </dialog>

    <dialog id="password-dialog" className="a-dialog a-dialog--small" aria-labelledby="password-title">
      <div className="a-dialog__head">
        <h2 id="password-title" className="a-dialog__title">Change password</h2>
        <button type="button" className="a-btn" id="password-close">Close</button>
      </div>
      <form id="password-form" className="a-dialog__body a-password-form" noValidate>
        <p className="a-muted">Enter your current password, then choose a new one for future sign-ins.</p>
        <div className="a-field">
          <label htmlFor="current-password">Current password</label>
          <input id="current-password" name="currentPassword" type="password" autoComplete="current-password" required />
        </div>
        <div className="a-field">
          <label htmlFor="new-password">New password</label>
          <input id="new-password" name="newPassword" type="password" autoComplete="new-password" required minLength={8} />
        </div>
        <div className="a-field">
          <label htmlFor="confirm-password">Confirm new password</label>
          <input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} />
        </div>
        <p className="a-error" id="password-error" role="alert" hidden></p>
        <div className="a-inline">
          <button className="a-btn a-btn--primary" id="password-save" type="submit">Save new password</button>
          <button className="a-btn" id="password-cancel" type="button">Cancel</button>
        </div>
      </form>
    </dialog>
  </div>

  
    </>
  );
}
