import Correction from './Correction.jsx';

export default function Message({ message }) {
  const { role, content, translation, corrections = [], checked } = message;

  if (role === 'user') {
    return <p className="my-2 ml-auto w-fit max-w-[85%] rounded-2xl bg-sky-500 px-4 py-2 text-white">{content}</p>;
  }

  return (
    <>
      {corrections.map((correction, index) => (
        <Correction key={index} {...correction} />
      ))}
      {checked && corrections.length === 0 && <p className="font-bold text-green-600">¡Muy bien! No mistakes.</p>}
      <div className="my-2 w-fit max-w-[85%] rounded-2xl border-2 border-gray-200 px-4 py-2">
        <p>{content}</p>
        <details className="text-sm text-gray-500">
          <summary className="cursor-pointer">Show English</summary>
          {translation}
        </details>
      </div>
    </>
  );
}
