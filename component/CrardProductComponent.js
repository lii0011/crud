export const CardProductComponet = ({ images, title, description, id }) => {
  return `
    <!-- Card -->
<div id=${id} class="flex flex-col  bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 shadow-2xs rounded-xl">
  <img class="w-full h-100 rounded-t-xl" src= ${images} alt="Card Image">
  <div class="p-4">
    <h3 class="font-semibold text-gray-800 dark:text-neutral-200">
      ${title}
    </h3>
    <p class="mt-1 text-gray-500 dark:text-neutral-400">
      ${description}
    </p>
    
  </div>
</div>
<!-- End Card -->`;
};
