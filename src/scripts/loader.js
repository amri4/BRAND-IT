/**
 * @param {string} id
 * @param {string} file
 */
async function loadComponent(id, file) {
    const response = await fetch(file);
    const html = await response.text();

    document.getElementById(id).innerHTML = html;
}