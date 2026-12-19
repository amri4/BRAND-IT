/**
 * @param {string} id
 * @param {string} file
 */
async function load(id, file) {
    document.getElementById(id).innerHTML =
        await (await fetch(file)).text();
}