// Parte 2: Creación de información (POST)


// Solicitud 4: Realice una solicitud POST para crear una nueva publicación asociada a un usuario existente.
// Incluya información como título y contenido.

const peticionPost = async (userId) => {
    const post = await fetch('http://localhost:3000/posts', {
        method: 'POST',
        body: JSON.stringify({
            userId: userId,
            title: "NUEVO POST",
            content: "CONTENIDO DEL NUEVO POST."
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    const data = await post.json();
    console.log("\nNueva publicacion creado:");
    console.log(data);
}
// peticionPost(2);


// Solicitud 5: Realice una solicitud POST para registrar un nuevo comentario relacionado con una publicación

const peticionPostComment = async (postId) => {
    const comment = await fetch(`http://localhost:3000/comments`, {
        method: 'POST',
        body: JSON.stringify({
            postId: postId,
            name: "COMENTARIO NUEVO",
            body: "EL CONTENIDO DEL COMENTARIO ESTA AQUI"
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    const data = await comment.json();
    console.log("\nNuevo comentario creado:");
    console.log(data);
}
// peticionPostComment("e14c");