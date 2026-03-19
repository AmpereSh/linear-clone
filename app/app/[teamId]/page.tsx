import { redirect } from "next/navigation";

export default function TeamPage({ params }: { params: { teamId: string } }) {
  redirect(`/app/${params.teamId}/issues`);
}
