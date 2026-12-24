import type { Metadata } from "next";
import UserDetailsPage, {
  generateUserMetadata,
  type UserDetailsPageProps,
} from "./users.id.page";

export async function generateMetadata(
  props: UserDetailsPageProps
): Promise<Metadata> {
  return generateUserMetadata(props);
}

export default function UserDetailsPageEntry(props: UserDetailsPageProps) {
  return <UserDetailsPage {...props} />;
}
