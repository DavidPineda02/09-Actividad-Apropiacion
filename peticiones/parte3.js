// Parte 3: Actualización de información (PUT y PATCH)


// Solicitud 6: Realice una solicitud PUT para actualizar completamente la información de una publicación existente.

const peticionPut = async (postId) => {
    const post = await fetch(`http://localhost:3000/posts/${postId}`, {
        method: 'PUT',
        body: JSON.stringify({
            userId: 2,
            title: "POST ACTUALIZADO",
            content: "CONTENIDO ACTUALIZADO DEL POST."
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    const data = await post.json();
    console.log("\nPublicacion Actualizada con PUT:");
    console.log(data);
}
// peticionPut("e14c");


// Solicitud 7: Realice una solicitud PATCH para modificar únicamente un campo específicode esa publicación.

const peticionPatch = async (postId) => {
    const post = await fetch(`http://localhost:3000/posts/${postId}`, {
        method: 'PATCH',
        body: JSON.stringify({
            title: "TITULO MODIFICADO CON PATCH"
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    const data = await post.json();
    console.log("\nPublicacion Modificada con PATCH:");
    console.log(data);
}
// peticionPatch("e14c");