export const DetailCardProductComponet = ({
  images,
  title,
  description,
  id,
}) => {
  return `
    <!-- Card -->
<div  class="flex  bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 shadow-2xs rounded-xl">
  <img class="w-125 rounded-t-xl" src= ${images} alt="Card Image">
  <div class="p-4">
    <h3 class="font-semibold text-6xl text-gray-800 dark:text-neutral-200">
      ${title}
    </h3>
    <p class="mt-1 text-lg text-gray-500 dark:text-neutral-400">
      ${description}
    </p>
    <br/>
    <a onclick="backHome()" class="mt-2 py-2 px-3 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-blue-600 dark:bg-blue-500 border border-transparent text-white hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-hidden focus:bg-blue-700 dark:focus:bg-blue-600 disabled:opacity-50 disabled:pointer-events-none" href="#">
      Back Home
    </a>
  </div>
</div>
<!-- End Card -->`;
};
