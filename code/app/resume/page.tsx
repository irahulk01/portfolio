import Resume from "../../components/Resume";
export const metadata = { title: "Résumé" };
export default function ResumePage() {
  return (
    <main id="top">
      <Resume standalone />
    </main>
  );
}
