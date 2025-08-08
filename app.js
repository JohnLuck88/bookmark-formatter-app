const fileInput = document.getElementById('fileInput');
const bookmarkList = document.getElementById('bookmarkList');

fileInput.addEventListener('change', handleFileSelect);

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const content = e.target.result;
            extractBookmarks(content);
        };
        reader.readAsText(file);
    }
}

function extractBookmarks(htmlContent) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    const links = doc.querySelectorAll('a');
    bookmarkList.innerHTML = '';

    links.forEach(link => {
        const url = link.href;
        const title = link.textContent || url;
        const listItem = document.createElement('li');
        listItem.innerHTML = `<a href="${url}" target="_blank">${title}</a>`;
        bookmarkList.appendChild(listItem);
    });
}