import { useState } from "react";

//guardar datos del formulario en product, usar setProducto para actualizarlos
function ProductForm() {
    const [productos, setProductos] = useState([]);
    const [producto, setProducto] = useState({
    nombre: "",
    precio: "",
    categoria: "",
    descripcion: "",
    stock: 1,
  });

  //Similar, maneja los errores
  const [error, setErrores] = useState({});

  //Se actualiza cuando un campo es modificado
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProducto((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const nuevoError = {};
    //valida si hay nombre vacío
    if (!producto.nombre.trim()) {
      nuevoError.nombre = "El nombre no puede estar vacío.";
    }
    //Valida si el precio es negativo
    if (producto.precio === "") {
      nuevoError.precio = "El precio es obligatorio.";
    } else if (Number(producto.precio) < 0) {
      nuevoError.precio = "El precio no puede ser negativo.";
    }
    //Valida que se haya seleccionado una opción
    if (!producto.categoria) {
      nuevoError.categoria = "Por favor seleccione una categoría.";
    }
    //valida si hay descripción vacía
    if (!producto.descripcion.trim()) {
      nuevoError.descripcion = "La descripción no puede estar vacía.";
    }

    return nuevoError;
  };

  const handleSubmit = (e) => {
    //Evita que la página recargue
    e.preventDefault();

    const validarError = validate();
    //Ve si hay errores
    if (Object.keys(validarError).length > 0) {
      setErrores(validarError);
      return;
    }
    const nuevoProducto = {
        ...producto,
        id: Date.now(),
    };

    setProductos((prev) => [...prev, nuevoProducto]);

    setErrores({});

    console.log("Producto registrado:", producto);
    
    setProducto({
        nombre: "",
        precio: "",
        categoria: "",
        descripcion: "",
        stock: 1,
    });
  };

  const eliminarProducto = (id) => {
  setProductos(productos.filter((producto) => producto.id !== id));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Ingreso de productos</h2>
        <p>Productos registrados: {productos.length}</p>
      <div>
        <label>Nombre:</label>
        <input
          type="text"
          name="nombre"
          value={producto.nombre}
          onChange={handleChange}
        />
        {error.nombre && <p>{error.nombre}</p>}
      </div>

      <div>
        <label>Precio:</label>
        <input
          type="number"
          name="precio"
          value={producto.precio}
          onChange={handleChange}
        />
        {error.precio && <p>{error.precio}</p>}
      </div>

      <div>
        <label>Categoría:</label>
        <select
          name="categoria"
          value={producto.categoria}
          onChange={handleChange}
        >
          <option value="">Seleccione una categoría</option>
          <option value="laptop">Laptop</option>
          <option value="monitor">Monitor</option>
          <option value="ventilador">Ventilador</option>
        </select>
        {error.categoria && <p>{error.categoria}</p>}
      </div>

      <div>
        <label>Descripción:</label>
        <textarea
          name="descripcion"
          value={producto.descripcion}
          onChange={handleChange}
        />
        {error.descripcion && <p>{error.descripcion}</p>}
      </div>

      <button type="submit">Registrar Producto</button>
      <div className="contenedor-productos">
  {productos.map((producto) => (
    <div
      key={producto.id}
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>{producto.nombre}</h3>

      <p>
        <strong>Descripción:</strong> {producto.descripcion}
      </p>

      <p>
        <strong>Precio:</strong> ${producto.precio}
      </p>

      <p>
        <strong>Categoría:</strong> {producto.categoria}
      </p>

      <p>
        <strong>Stock:</strong> {producto.stock}
      </p>

      <button
        onClick={() => eliminarProducto(producto.id)}
      >
        Eliminar Producto
      </button>
    </div>
  ))}
</div>
    </form>
  );
}
export default ProductForm;