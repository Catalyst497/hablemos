export default function Correction({ wrong, right, why }) {
  return (
    <div className="my-2 rounded-2xl border-2 border-yellow-400 bg-yellow-50 px-4 py-2">
      <p className="font-black">
        <del className="text-red-600">{wrong}</del> <ins className="text-green-700 no-underline">{right}</ins>
      </p>
      <p>{why}</p>
    </div>
  );
}
