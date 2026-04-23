/** slick и fancybox подключаются из разметки страницы (секции отзывов и т.д.). */
const SRC = [
  "/legacy-config.js",
  "/images/js/jquery-1.8.2.min.js",
  "/images/js/jquery.maskedinput.js",
  "/images/js/jquery.form.min.js",
  "/images/js/jquery.placeholder.min.js",
  "/images/js/timer.js",
  "/images/js/slidering.js",
  "/images/js/scripts.js",
];

/** Порядок как в оригинальном лендинге; defer сохраняет порядок исполнения. */
export function DeferredScripts() {
  return (
    <>
      {SRC.map((src) => (
        <script key={src} defer src={src} />
      ))}
    </>
  );
}
