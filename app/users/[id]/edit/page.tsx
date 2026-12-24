import type { Metadata } from "next";
import EditUserPage, {
  generateEditUserMetadata,
  type EditUserPageProps,
} from "./users.id.edit.page";

export async function generateMetadata(
  props: EditUserPageProps
): Promise<Metadata> {
  return generateEditUserMetadata(props);
}

export default function EditUserPageEntry(props: EditUserPageProps) {
  return <EditUserPage {...props} />;
}
