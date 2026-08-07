import { useTheme } from "../ThemeContext.jsx";

function ThemePalette() {
  const { setTheme } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="group relative h-10 w-10">
        {/* Dark */}
        <button
          type="button"
          aria-label="Switch to dark theme"
          onClick={() => setTheme("dark")}
          className="
            absolute top-0 left-0 z-1
            h-6 w-6 rounded-full bg-[#111827] shadow-lg border border-(--l2)
            transition-all duration-300 ease-out hover:cursor-pointer
            group-hover:-translate-x-5 group-hover:-translate-y-5 
            group-focus-within:-translate-x-5 group-focus-within:-translate-y-5 
            focus:z-10"
        />

        {/* Pink */}
        <button
          type="button"
          aria-label="Switch to pink theme"
          onClick={() => setTheme("pink")}
          className="
            absolute top-0 left-0
            h-6 w-6 rounded-full bg-pink-400 shadow-lg border border-(--l2)
            transition-all duration-300 ease-out hover:cursor-pointer
            group-hover:translate-x-2 group-hover:-translate-y-5 
            group-focus-within:translate-x-2 group-focus-within:-translate-y-5
            focus:z-10"
        />

        {/* Light */}
        <button
          type="button"
          aria-label="Switch to light theme"
          onClick={() => setTheme("light")}
          className="
            absolute top-0 left-0
            h-6 w-6 rounded-full bg-white shadow-lg border border-(--l2)
            transition-all duration-300 ease-out hover:cursor-pointer
            group-hover:translate-y-1 group-focus-within:translate-y-1 
            focus:z-10"
        />
      </div>
    </div>
  );
}

export default ThemePalette;