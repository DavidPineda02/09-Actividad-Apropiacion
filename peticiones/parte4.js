// Parte 4: Eliminación de información (DELETE)

// Solicitud 8: Realice una solicitud DELETE para eliminar una publicación existente.

const peticionDelete = (postId) => {
    fetch(`http://localhost:3000/posts/${postId}`, {
        method: 'DELETE'
    });
}
peticionDelete(2);