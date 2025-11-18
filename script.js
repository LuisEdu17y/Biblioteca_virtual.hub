// Função para abrir PDF
function abrirPDF(caminho) {
    if(caminho) {
        window.open(caminho, '_blank');
    } else {
        alert("Link não disponível no momento.");
    }
}

// Função de Pesquisa (Filtro)
document.getElementById('searchInput').addEventListener('keyup', function() {
    let filter = this.value.toUpperCase();
    let books = document.querySelectorAll('.book-item');

    books.forEach(function(book) {
        let title = book.querySelector('.card-title').textContent || book.querySelector('.card-title').innerText;
        let author = book.querySelector('.card-author').textContent || book.querySelector('.card-author').innerText;
        
        if (title.toUpperCase().indexOf(filter) > -1 || author.toUpperCase().indexOf(filter) > -1) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }
    });
});
