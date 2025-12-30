import { redirect } from "next/navigation"

export default function EmployerVerifyRedirect() {
  // Backwards compatibility: redirect /employer/verify to top-level /verify
  redirect("/verify")
}
