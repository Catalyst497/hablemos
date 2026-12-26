// Full class names, so Tailwind can detect them.
const COLORS = {
  green: 'bg-green-500 text-white border-green-700',
  blue: 'bg-sky-500 text-white border-sky-700',
  purple: 'bg-purple-500 text-white border-purple-700',
  orange: 'bg-orange-500 text-white border-orange-700',
  red: 'bg-red-500 text-white border-red-700',
  gray: 'bg-gray-100 text-gray-700 border-gray-300',
};

export default function Button({ color = 'blue', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-2xl border-b-4 px-4 py-2 font-bold active:translate-y-0.5 active:border-b-2 disabled:opacity-50 ${COLORS[color]} ${className}`}
      {...props}
    />
  );
}
