/* Loader wrapper kept for backwards compatibility.
   Real script was moved to js/script.js. This small stub dynamically
   inserts the new script so any reference to /script.js still works.
*/

(function () {
  var s = document.createElement('script');
  s.src = 'js/script.js';
  s.defer = true;
  document.head.appendChild(s);
})();
