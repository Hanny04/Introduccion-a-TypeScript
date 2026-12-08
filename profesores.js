const profesores = [
	{
		id: 1,
		nombre: "Ana Garcia",
		materias: ["Biologia", "Quimica"],
	},
	{
		id: 2,
		nombre: "Luis Martinez",
		materias: ["algebra", "Geometria", "Estadistica"],
	},
	{
		id: 3,
		nombre: "Sofia Hernandez",
		materias: ["Espanol", "Literatura"],
	},
	{
		id: 4,
		nombre: "Diego Ramirez",
		materias: ["Historia universal"],
	},
	{
		id: 5,
		nombre: "Valeria Torres",
		materias: ["Ingles", "Frances", "Aleman"],
	},
];

function renderizarProfesores(profesores) {
	const lista = document.getElementById("lista-profesores");


	const fragmento = document.createDocumentFragment();

	for (const profesor of profesores) {
		const articulo = document.createElement("article");
		const encabezado = document.createElement("div");
		const nombre = document.createElement("h2");
		const detalles = document.createElement("details");
		const resumen = document.createElement("summary");
		const materias = document.createElement("ul");

		nombre.textContent = profesor.nombre;
		resumen.textContent = "Ver materias";

		for (const materia of profesor.materias) {
			const elementoMateria = document.createElement("li");
			elementoMateria.textContent = materia;
			materias.append(elementoMateria);
		}

		encabezado.append(nombre);
		detalles.append(resumen, materias);
		articulo.append(encabezado, detalles);
		fragmento.append(articulo);
	}

	lista.replaceChildren(fragmento);
}

renderizarProfesores(profesores);