import ContestList from "../../../components/ContestList";

export default function ContestsPage() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Danh sách cuộc thi</h1>
      <ContestList />
    </div>
  );
}
