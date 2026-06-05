<?php

$server = 'localhost:3306';
$username = 'root';
$password = '';
$database = 'hospital_gabriela';

try {
    $con = new PDO("mysql:host=$server;dbname=$database;", $username, $password);
    $con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    if ($_SERVER["REQUEST_METHOD"] == "POST") {

        // ============================
        // 1. Captura de datos del formulario
        // ============================

        $id1 = $_POST["ide"];
        $nombre1 = $_POST["nombre"];
        $edad1 = $_POST["edad"];
        $genero1 = $_POST["genero"];
        $nacimiento1 = $_POST["fecha"];
        $correo1 = $_POST["email"];
        $nacionalidad1 = $_POST["pais"];
        $telefono1 = $_POST["telefono"];
        $zona1 = $_POST["zona"];
        $sangre1 = $_POST["sangre"];
        $comentario1 = $_POST["mensaje"];

        // Checkboxes de donación → convertir array a texto
        $donaciones = isset($_POST["donacion"]) ? implode(", ", $_POST["donacion"]) : "";

        // ============================
        // 2. Manejo de archivo (foto identidad)
        // ============================

        $foto_nombre = $_FILES["fotoide"]["name"];
        $foto_tmp = $_FILES["fotoide"]["tmp_name"];

        // Carpeta donde se guardarán las fotos
        $carpeta = "fotos/";

        // Crear carpeta si no existe
        if (!file_exists($carpeta)) {
            mkdir($carpeta, 0777, true);
        }

        // Ruta final
        $ruta_final = $carpeta . $foto_nombre;

        // Mover archivo
        move_uploaded_file($foto_tmp, $ruta_final);

        // ============================
        // 3. Insertar en la base de datos
        // ============================

        $sql = "INSERT INTO donantes 
        (identidad, Nombre, edad, genero, fecha_nacimiento, correo, nacionalidad, telefono_movil, zona_procedencia, tipo_sangre, fecha_donacion, foto_id, comentario)
        VALUES 
        (:ide, :nombre, :edad, :genero, :fecha, :correo, :pais, :telefono, :zona, :sangre, :donacion, :foto, :comentario)";

        $stmt = $con->prepare($sql);

        $stmt->bindParam(':ide', $id1);
        $stmt->bindParam(':nombre', $nombre1);
        $stmt->bindParam(':edad', $edad1);
        $stmt->bindParam(':genero', $genero1);
        $stmt->bindParam(':fecha', $nacimiento1);
        $stmt->bindParam(':correo', $correo1);
        $stmt->bindParam(':pais', $nacionalidad1);
        $stmt->bindParam(':telefono', $telefono1);
        $stmt->bindParam(':zona', $zona1);
        $stmt->bindParam(':sangre', $sangre1);
        $stmt->bindParam(':donacion', $donaciones);
        $stmt->bindParam(':foto', $foto_nombre);
        $stmt->bindParam(':comentario', $comentario1);

        if ($stmt->execute()) {
            echo "Datos almacenados correctamente.";
        } else {
            echo "Error al almacenar los datos.";
        }
    }

} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}

?>
