window.VULNS = [
 {
  "id": "CWE-121",
  "cwe": "CWE-121",
  "name": "Desbordamiento de búfer en la pila (stack)",
  "aliases": [
   "stack buffer overflow",
   "desbordamiento pila",
   "gets",
   "strcpy"
  ]
 },
 {
  "id": "CWE-122",
  "cwe": "CWE-122",
  "name": "Desbordamiento de búfer en el heap",
  "aliases": [
   "heap buffer overflow",
   "desbordamiento monticulo",
   "malloc strcpy"
  ]
 },
 {
  "id": "CWE-125",
  "cwe": "CWE-125",
  "name": "Lectura fuera de límites (out-of-bounds read)",
  "aliases": [
   "oob read",
   "heartbleed",
   "over-read",
   "lectura fuera de rango"
  ]
 },
 {
  "id": "CWE-787",
  "cwe": "CWE-787",
  "name": "Escritura fuera de límites (out-of-bounds write)",
  "aliases": [
   "oob write",
   "escritura fuera de rango",
   "indice"
  ]
 },
 {
  "id": "CWE-193",
  "cwe": "CWE-193",
  "name": "Off-by-one / falta de terminador nulo",
  "aliases": [
   "off by one",
   "null terminator",
   "strncpy sizeof",
   "readlink"
  ]
 },
 {
  "id": "CWE-134",
  "cwe": "CWE-134",
  "name": "Cadena de formato controlada externamente (format string)",
  "aliases": [
   "format string",
   "printf",
   "fprintf",
   "%n",
   "%x"
  ]
 },
 {
  "id": "CWE-190",
  "cwe": "CWE-190",
  "name": "Desbordamiento/underflow de entero (integer overflow)",
  "aliases": [
   "integer overflow",
   "wraparound",
   "signedness",
   "entero",
   "malloc size"
  ]
 },
 {
  "id": "CWE-416",
  "cwe": "CWE-416",
  "name": "Uso después de liberar (use-after-free)",
  "aliases": [
   "use after free",
   "uaf",
   "dangling pointer",
   "tras free"
  ]
 },
 {
  "id": "CWE-415",
  "cwe": "CWE-415",
  "name": "Doble liberación (double free)",
  "aliases": [
   "double free",
   "free dos veces"
  ]
 },
 {
  "id": "CWE-476",
  "cwe": "CWE-476",
  "name": "Desreferencia de puntero nulo (null dereference)",
  "aliases": [
   "null pointer",
   "puntero nulo",
   "nullptr",
   "npe"
  ]
 },
 {
  "id": "CWE-401",
  "cwe": "CWE-401",
  "name": "Fuga de memoria / recursos no liberados",
  "aliases": [
   "memory leak",
   "resource leak",
   "fuga de memoria",
   "fclose",
   "no libera"
  ]
 },
 {
  "id": "CWE-367",
  "cwe": "CWE-367",
  "name": "Condición de carrera TOCTOU",
  "aliases": [
   "toctou",
   "race condition",
   "condicion de carrera",
   "access fopen",
   "time of check"
  ]
 },
 {
  "id": "CWE-78",
  "cwe": "CWE-78",
  "name": "Inyección de comandos del sistema operativo",
  "aliases": [
   "command injection",
   "os command",
   "system(",
   "runtime.exec",
   "popen",
   "inyeccion de comandos"
  ]
 },
 {
  "id": "CWE-94",
  "cwe": "CWE-94",
  "name": "Inyección de código (code injection)",
  "aliases": [
   "code injection",
   "eval",
   "inyeccion de codigo",
   "include dinamico"
  ]
 },
 {
  "id": "CWE-89",
  "cwe": "CWE-89",
  "name": "Inyección SQL",
  "aliases": [
   "sql injection",
   "sqli",
   "inyeccion sql",
   "concatenar sql",
   "statement"
  ]
 },
 {
  "id": "CWE-79",
  "cwe": "CWE-79",
  "name": "Cross-Site Scripting (XSS)",
  "aliases": [
   "xss",
   "cross site scripting",
   "scripting",
   "out.println",
   "innerhtml"
  ]
 },
 {
  "id": "CWE-22",
  "cwe": "CWE-22",
  "name": "Recorrido de rutas (path traversal)",
  "aliases": [
   "path traversal",
   "directory traversal",
   "../",
   "recorrido de directorios",
   "lfi",
   "file"
  ]
 },
 {
  "id": "CWE-611",
  "cwe": "CWE-611",
  "name": "Entidad externa XML (XXE)",
  "aliases": [
   "xxe",
   "xml external entity",
   "documentbuilder",
   "dtd",
   "entidad externa"
  ]
 },
 {
  "id": "CWE-502",
  "cwe": "CWE-502",
  "name": "Deserialización de datos no confiables",
  "aliases": [
   "deserializacion",
   "deserialization",
   "readobject",
   "unserialize",
   "pickle",
   "insecure deserialization"
  ]
 },
 {
  "id": "CWE-918",
  "cwe": "CWE-918",
  "name": "Server-Side Request Forgery (SSRF)",
  "aliases": [
   "ssrf",
   "server side request forgery",
   "peticion del lado del servidor",
   "fetch url",
   "openconnection"
  ]
 },
 {
  "id": "CWE-352",
  "cwe": "CWE-352",
  "name": "Cross-Site Request Forgery (CSRF)",
  "aliases": [
   "csrf",
   "cross site request forgery",
   "token anti-csrf",
   "falsificacion de peticion"
  ]
 },
 {
  "id": "CWE-601",
  "cwe": "CWE-601",
  "name": "Redirección abierta a sitio no confiable (open redirect)",
  "aliases": [
   "open redirect",
   "redireccion abierta",
   "sendredirect",
   "returnurl"
  ]
 },
 {
  "id": "CWE-434",
  "cwe": "CWE-434",
  "name": "Subida de ficheros sin restringir",
  "aliases": [
   "unrestricted file upload",
   "subida de ficheros",
   "upload",
   "multipart",
   "webshell"
  ]
 },
 {
  "id": "CWE-306",
  "cwe": "CWE-306",
  "name": "Falta de autenticación en función crítica",
  "aliases": [
   "missing authentication",
   "autenticacion ausente",
   "sin login",
   "broken authentication"
  ]
 },
 {
  "id": "CWE-639",
  "cwe": "CWE-639",
  "name": "IDOR / control de acceso roto (autorización)",
  "aliases": [
   "idor",
   "broken access control",
   "autorizacion rota",
   "referencia directa insegura",
   "authorization",
   "incorrect authorization"
  ]
 },
 {
  "id": "CWE-798",
  "cwe": "CWE-798",
  "name": "Credenciales embebidas en el código (hardcoded)",
  "aliases": [
   "hardcoded password",
   "credenciales embebidas",
   "contrasena en codigo",
   "secret in code"
  ]
 },
 {
  "id": "CWE-330",
  "cwe": "CWE-330",
  "name": "Aleatoriedad débil / semilla predecible",
  "aliases": [
   "weak random",
   "insecure randomness",
   "rand",
   "srand",
   "math.random",
   "new random",
   "semilla",
   "predecible"
  ]
 },
 {
  "id": "CWE-327",
  "cwe": "CWE-327",
  "name": "Algoritmo criptográfico débil o roto",
  "aliases": [
   "weak crypto",
   "md5",
   "sha1",
   "des",
   "ecb",
   "broken crypto",
   "algoritmo debil"
  ]
 },
 {
  "id": "CWE-311",
  "cwe": "CWE-311",
  "name": "Datos sensibles sin cifrar (falta de cifrado)",
  "aliases": [
   "missing encryption",
   "sin cifrar",
   "cleartext",
   "texto plano",
   "http"
  ]
 },
 {
  "id": "CWE-209",
  "cwe": "CWE-209",
  "name": "Fuga de información en mensajes de error",
  "aliases": [
   "information exposure",
   "fuga de informacion",
   "printstacktrace",
   "error message",
   "stack trace"
  ]
 },
 {
  "id": "CWE-252",
  "cwe": "CWE-252",
  "name": "No comprobar el valor de retorno",
  "aliases": [
   "unchecked return value",
   "valor de retorno",
   "rs.next",
   "read return"
  ]
 },
 {
  "id": "CWE-584",
  "cwe": "CWE-584",
  "name": "return/break dentro de finally (excepción tragada)",
  "aliases": [
   "return in finally",
   "finally",
   "excepcion tragada",
   "break finally"
  ]
 },
 {
  "id": "CWE-636",
  "cwe": "CWE-636",
  "name": "No fallar de forma segura (fail-open)",
  "aliases": [
   "fail open",
   "no fallar seguro",
   "default permit",
   "isadmin true"
  ]
 },
 {
  "id": "CWE-117",
  "cwe": "CWE-117",
  "name": "Falsificación / inyección en logs (log forging)",
  "aliases": [
   "log forging",
   "log injection",
   "crlf log",
   "falsificacion de logs"
  ]
 },
 {
  "id": "CWE-113",
  "cwe": "CWE-113",
  "name": "HTTP Response Splitting / inyección CRLF en cabecera",
  "aliases": [
   "http response splitting",
   "crlf",
   "header injection",
   "addheader",
   "setheader"
  ]
 },
 {
  "id": "CWE-90",
  "cwe": "CWE-90",
  "name": "Inyección LDAP",
  "aliases": [
   "ldap injection",
   "inyeccion ldap",
   "search filter"
  ]
 },
 {
  "id": "CWE-643",
  "cwe": "CWE-643",
  "name": "Inyección XPath",
  "aliases": [
   "xpath injection",
   "inyeccion xpath"
  ]
 },
 {
  "id": "CWE-338",
  "cwe": "CWE-338",
  "name": "PRNG no criptográfico para seguridad",
  "aliases": [
   "prng",
   "secure random",
   "token predecible",
   "non-cryptographic prng"
  ]
 },
 {
  "id": "CWE-020",
  "cwe": "CWE-20",
  "name": "Validación de entrada indebida (genérica)",
  "aliases": [
   "improper input validation",
   "validacion de entrada",
   "sin validar"
  ]
 },
 {
  "id": "CWE-259",
  "cwe": "CWE-259",
  "name": "Uso de contraseña embebida/por defecto",
  "aliases": [
   "default password",
   "contrasena por defecto"
  ]
 },
 {
  "id": "CWE-732",
  "cwe": "CWE-732",
  "name": "Permisos incorrectos sobre recurso",
  "aliases": [
   "incorrect permission",
   "permisos",
   "chmod 777",
   "world writable"
  ]
 },
 {
  "id": "CWE-350",
  "cwe": "CWE-350",
  "name": "Confianza indebida en DNS / límite de confianza",
  "aliases": [
   "dns",
   "trust boundary",
   "gethostbyaddr",
   "reverse dns",
   "confianza dns",
   "getbyname"
  ]
 },
 {
  "id": "CWE-184",
  "cwe": "CWE-184",
  "name": "Lista negra incompleta / reparar en vez de rechazar",
  "aliases": [
   "blacklist",
   "lista negra",
   "censurar",
   "denylist"
  ]
 },
 {
  "id": "CWE-676",
  "cwe": "CWE-676",
  "name": "Uso de función peligrosa",
  "aliases": [
   "dangerous function",
   "funcion peligrosa",
   "strcpy",
   "gets"
  ]
 }
];

window.EXERCISES = [
 {
  "id": "c-001",
  "lang": "cpp",
  "answer": "CWE-121",
  "code": "void leerNombre() {\n    char nombre[16];\n    printf(\"Introduce tu nombre: \");\n    gets(nombre);\n    printf(\"Hola %s\\n\", nombre);\n}"
 },
 {
  "id": "c-002",
  "lang": "cpp",
  "answer": "CWE-121",
  "code": "void copiar(const char *entrada) {\n    char destino[32];\n    strcpy(destino, entrada);\n    procesar(destino);\n}"
 },
 {
  "id": "c-003",
  "lang": "cpp",
  "answer": "CWE-122",
  "accepts": [
   "CWE-121"
  ],
  "code": "void func(const char *src) {\n    char *buf = (char*) malloc(32);\n    strcpy(buf, src);\n    printf(\"%s\", buf);\n    free(buf);\n}"
 },
 {
  "id": "c-004",
  "lang": "cpp",
  "answer": "CWE-193",
  "code": "void copia(char *entrada) {\n    char destino[16];\n    strncpy(destino, entrada, sizeof(destino));\n    printf(\"%s\", destino);\n}"
 },
 {
  "id": "c-005",
  "lang": "cpp",
  "answer": "CWE-134",
  "code": "void logError(char *mensaje) {\n    fprintf(stderr, mensaje);\n}"
 },
 {
  "id": "c-006",
  "lang": "cpp",
  "answer": "CWE-134",
  "code": "void mostrar(char *entradaUsuario) {\n    printf(entradaUsuario);\n}"
 },
 {
  "id": "c-007",
  "lang": "cpp",
  "answer": "CWE-190",
  "accepts": [
   "CWE-122",
   "CWE-121"
  ],
  "code": "char* reservar(int n) {\n    char *p = (char*) malloc(n * sizeof(char));\n    for (int i = 0; i < n; i++) p[i] = leerByte();\n    return p;\n}"
 },
 {
  "id": "c-008",
  "lang": "cpp",
  "answer": "CWE-190",
  "accepts": [
   "CWE-125"
  ],
  "code": "void recibir(int fd) {\n    short len;\n    read(fd, &len, sizeof(len));\n    if (len <= 512) {\n        char buf[512];\n        memcpy(buf, origen, len);\n    }\n}"
 },
 {
  "id": "c-009",
  "lang": "cpp",
  "answer": "CWE-416",
  "code": "void procesar() {\n    char *datos = (char*) malloc(64);\n    free(datos);\n    strcpy(datos, \"valor\");\n}"
 },
 {
  "id": "c-010",
  "lang": "cpp",
  "answer": "CWE-415",
  "code": "void limpiar(char *buf) {\n    free(buf);\n    if (error) {\n        free(buf);\n    }\n}"
 },
 {
  "id": "c-011",
  "lang": "cpp",
  "answer": "CWE-476",
  "code": "int longitud(char *s) {\n    char *copia = strdup(s);\n    return strlen(copia);\n}"
 },
 {
  "id": "c-012",
  "lang": "cpp",
  "answer": "CWE-401",
  "code": "int procesarFichero(char *nombre) {\n    FILE *f = fopen(nombre, \"r\");\n    char *buf = (char*) malloc(1024);\n    if (leer(f, buf) < 0) {\n        return -1;\n    }\n    fclose(f); free(buf);\n    return 0;\n}"
 },
 {
  "id": "c-013",
  "lang": "cpp",
  "answer": "CWE-78",
  "code": "void backup(const char *fichero) {\n    char cmd[256];\n    sprintf(cmd, \"tar -czf backup.tgz %s\", fichero);\n    system(cmd);\n}"
 },
 {
  "id": "c-014",
  "lang": "cpp",
  "answer": "CWE-367",
  "code": "void escribir(const char *ruta) {\n    if (access(ruta, W_OK) == 0) {\n        FILE *f = fopen(ruta, \"w\");\n        fputs(\"datos\", f);\n        fclose(f);\n    }\n}"
 },
 {
  "id": "c-015",
  "lang": "cpp",
  "answer": "CWE-125",
  "accepts": [
   "CWE-020"
  ],
  "code": "void heartbeat(char *payload, int longitudPedida) {\n    char respuesta[1024];\n    memcpy(respuesta, payload, longitudPedida);\n    enviar(respuesta, longitudPedida);\n}"
 },
 {
  "id": "c-016",
  "lang": "cpp",
  "answer": "CWE-798",
  "accepts": [
   "CWE-259"
  ],
  "code": "bool conectarBD() {\n    const char *usuario = \"admin\";\n    const char *clave   = \"P@ssw0rd2023\";\n    return db_connect(\"10.0.0.5\", usuario, clave);\n}"
 },
 {
  "id": "c-017",
  "lang": "cpp",
  "answer": "CWE-330",
  "accepts": [
   "CWE-338"
  ],
  "code": "unsigned int generarTokenSesion() {\n    srand(time(NULL));\n    return rand();\n}"
 },
 {
  "id": "j-001",
  "lang": "java",
  "answer": "CWE-89",
  "code": "String user = request.getParameter(\"user\");\nStatement st = conn.createStatement();\nResultSet rs = st.executeQuery(\n    \"SELECT * FROM usuarios WHERE nombre = '\" + user + \"'\");"
 },
 {
  "id": "j-002",
  "lang": "java",
  "answer": "CWE-89",
  "code": "public User login(String email, String pass) {\n    String q = \"SELECT * FROM users WHERE email='\" + email +\n               \"' AND pass='\" + pass + \"'\";\n    return jdbc.query(q);\n}"
 },
 {
  "id": "j-003",
  "lang": "java",
  "answer": "CWE-79",
  "code": "protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    String nombre = req.getParameter(\"nombre\");\n    resp.setContentType(\"text/html\");\n    resp.getWriter().println(\"<h1>Hola \" + nombre + \"</h1>\");\n}"
 },
 {
  "id": "j-004",
  "lang": "java",
  "answer": "CWE-22",
  "code": "String fichero = request.getParameter(\"file\");\nFile f = new File(\"/var/www/docs/\" + fichero);\nreturn new FileInputStream(f);"
 },
 {
  "id": "j-005",
  "lang": "java",
  "answer": "CWE-78",
  "code": "String host = request.getParameter(\"host\");\nProcess p = Runtime.getRuntime().exec(\"ping -c 1 \" + host);"
 },
 {
  "id": "j-006",
  "lang": "java",
  "answer": "CWE-798",
  "accepts": [
   "CWE-259"
  ],
  "code": "public class DbUtil {\n    private static final String URL = \"jdbc:mysql://db/app\";\n    private static final String USER = \"root\";\n    private static final String PASS = \"Sup3rS3cret!\";\n}"
 },
 {
  "id": "j-007",
  "lang": "java",
  "answer": "CWE-330",
  "accepts": [
   "CWE-338"
  ],
  "code": "public String nuevoTokenReset() {\n    Random r = new Random(System.currentTimeMillis());\n    return Long.toHexString(r.nextLong());\n}"
 },
 {
  "id": "j-008",
  "lang": "java",
  "answer": "CWE-327",
  "code": "public String hashPassword(String p) throws Exception {\n    MessageDigest md = MessageDigest.getInstance(\"MD5\");\n    return Base64.getEncoder().encodeToString(md.digest(p.getBytes()));\n}"
 },
 {
  "id": "j-009",
  "lang": "java",
  "answer": "CWE-502",
  "code": "ObjectInputStream in = new ObjectInputStream(request.getInputStream());\nObjeto obj = (Objeto) in.readObject();\nobj.procesar();"
 },
 {
  "id": "j-010",
  "lang": "java",
  "answer": "CWE-611",
  "code": "DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();\nDocumentBuilder db = dbf.newDocumentBuilder();\nDocument doc = db.parse(request.getInputStream());"
 },
 {
  "id": "j-011",
  "lang": "java",
  "answer": "CWE-918",
  "code": "String url = request.getParameter(\"url\");\nURLConnection c = new URL(url).openConnection();\nInputStream is = c.getInputStream();\ncopiar(is, response.getOutputStream());"
 },
 {
  "id": "j-012",
  "lang": "java",
  "answer": "CWE-601",
  "code": "String destino = request.getParameter(\"returnUrl\");\nresponse.sendRedirect(destino);"
 },
 {
  "id": "j-013",
  "lang": "java",
  "answer": "CWE-639",
  "accepts": [
   "CWE-306"
  ],
  "code": "@GetMapping(\"/factura/{id}\")\npublic Factura ver(@PathVariable Long id) {\n    return facturaRepo.findById(id).get();\n}"
 },
 {
  "id": "j-014",
  "lang": "java",
  "answer": "CWE-584",
  "code": "static boolean validar() {\n    try {\n        return comprobarFirma();\n    } finally {\n        return true;\n    }\n}"
 },
 {
  "id": "j-015",
  "lang": "java",
  "answer": "CWE-209",
  "code": "try {\n    procesarPago(req);\n} catch (Exception e) {\n    response.getWriter().println(\"Error: \" + e.toString());\n    e.printStackTrace(response.getWriter());\n}"
 },
 {
  "id": "j-016",
  "lang": "java",
  "answer": "CWE-636",
  "accepts": [
   "CWE-306"
  ],
  "code": "boolean isAdmin = true;\ntry {\n    isAdmin = usuario.tieneRol(\"ADMIN\");\n} catch (Exception e) {\n    log.warn(\"no se pudo comprobar rol\");\n}\nif (isAdmin) panelAdministracion();"
 },
 {
  "id": "j-017",
  "lang": "java",
  "answer": "CWE-117",
  "accepts": [
   "CWE-113"
  ],
  "code": "String val = request.getParameter(\"val\");\nlogger.info(\"Valor recibido = \" + val);"
 },
 {
  "id": "j-018",
  "lang": "java",
  "answer": "CWE-252",
  "code": "ResultSet rs = st.executeQuery(\"SELECT saldo FROM cuentas WHERE id=\" + id);\nrs.next();\nint saldo = rs.getInt(1);"
 },
 {
  "id": "j-019",
  "lang": "java",
  "answer": "CWE-434",
  "code": "Part part = request.getPart(\"archivo\");\nString nombre = part.getSubmittedFileName();\npart.write(\"/var/www/uploads/\" + nombre);"
 },
 {
  "id": "j-020",
  "lang": "java",
  "answer": "CWE-94",
  "code": "ScriptEngine engine = new ScriptEngineManager().getEngineByName(\"js\");\nString expr = request.getParameter(\"formula\");\nObject r = engine.eval(expr);"
 },
 {
  "id": "ga-01",
  "lang": "cpp",
  "answer": "CWE-121",
  "code": "#include <stdio.h>\n\nvoid read_username(void) {\n    char name[32];\n    printf(\"Enter your name: \");\n    gets(name);\n    printf(\"Welcome, %s\\n\", name);\n}\n\nint main(void) {\n    read_username();\n    return 0;\n}"
 },
 {
  "id": "ga-02",
  "lang": "cpp",
  "answer": "CWE-121",
  "code": "#include <string.h>\n#include <stdio.h>\n\nint handle_request(const char *path) {\n    char local[64];\n    strcpy(local, path);\n    FILE *f = fopen(local, \"r\");\n    if (f) fclose(f);\n    return 0;\n}\n\nint main(int argc, char **argv) {\n    if (argc > 1) handle_request(argv[1]);\n    return 0;\n}"
 },
 {
  "id": "ga-03",
  "lang": "cpp",
  "answer": "CWE-121",
  "code": "#include <stdio.h>\n\nvoid log_event(const char *user, const char *action) {\n    char line[80];\n    sprintf(line, \"user=%s action=%s status=completed\", user, action);\n    printf(\"%s\\n\", line);\n}\n\nint main(int argc, char **argv) {\n    log_event(argv[1], argv[2]);\n    return 0;\n}"
 },
 {
  "id": "ga-04",
  "lang": "cpp",
  "answer": "CWE-122",
  "code": "#include <stdlib.h>\n#include <string.h>\n\nchar *duplicate_header(const char *value) {\n    char *buf = (char *)malloc(16);\n    strcpy(buf, value);\n    return buf;\n}\n\nint main(int argc, char **argv) {\n    char *h = duplicate_header(argv[1]);\n    free(h);\n    return 0;\n}"
 },
 {
  "id": "ga-05",
  "lang": "cpp",
  "answer": "CWE-122",
  "code": "#include <stdlib.h>\n#include <string.h>\n\nvoid store_packet(const unsigned char *data, unsigned int len) {\n    unsigned char *slot = (unsigned char *)malloc(256);\n    memcpy(slot, data, len);\n    process(slot);\n    free(slot);\n}\n\nvoid process(unsigned char *p);"
 },
 {
  "id": "ga-06",
  "lang": "cpp",
  "answer": "CWE-125",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint table[100];\n\nint lookup_value(const char *arg) {\n    int idx = atoi(arg);\n    return table[idx];\n}\n\nint main(int argc, char **argv) {\n    printf(\"value=%d\\n\", lookup_value(argv[1]));\n    return 0;\n}"
 },
 {
  "id": "ga-07",
  "lang": "cpp",
  "answer": "CWE-125",
  "code": "#include <string.h>\n#include <stdio.h>\n\nvoid send_chunk(const char *src, int user_len) {\n    char out[128];\n    memcpy(out, src, user_len);\n    fwrite(out, 1, user_len, stdout);\n}\n\nint main(int argc, char **argv) {\n    send_chunk(\"short\", atoi(argv[1]));\n    return 0;\n}"
 },
 {
  "id": "ga-08",
  "lang": "cpp",
  "answer": "CWE-787",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid set_slot(const char *idx_str, const char *val_str) {\n    int scores[10];\n    int i = atoi(idx_str);\n    scores[i] = atoi(val_str);\n    printf(\"stored\\n\");\n}\n\nint main(int argc, char **argv) {\n    set_slot(argv[1], argv[2]);\n    return 0;\n}"
 },
 {
  "id": "ga-09",
  "lang": "cpp",
  "answer": "CWE-193",
  "code": "#include <string.h>\n#include <stdio.h>\n\nvoid copy_label(const char *input) {\n    char label[16];\n    strncpy(label, input, sizeof(label));\n    printf(\"label=%s\\n\", label);\n}\n\nint main(int argc, char **argv) {\n    copy_label(argv[1]);\n    return 0;\n}"
 },
 {
  "id": "ga-10",
  "lang": "cpp",
  "answer": "CWE-134",
  "code": "#include <stdio.h>\n\nvoid print_status(const char *msg) {\n    printf(msg);\n    printf(\"\\n\");\n}\n\nint main(int argc, char **argv) {\n    print_status(argv[1]);\n    return 0;\n}"
 },
 {
  "id": "ga-11",
  "lang": "cpp",
  "answer": "CWE-134",
  "code": "#include <syslog.h>\n\nvoid audit(const char *user_input) {\n    openlog(\"app\", LOG_PID, LOG_USER);\n    syslog(LOG_INFO, user_input);\n    closelog();\n}\n\nint main(int argc, char **argv) {\n    audit(argv[1]);\n    return 0;\n}"
 },
 {
  "id": "ga-12",
  "lang": "cpp",
  "answer": "CWE-190",
  "code": "#include <stdlib.h>\n#include <string.h>\n\nint *make_array(int count) {\n    int *arr = (int *)malloc(count * sizeof(int));\n    for (int i = 0; i < count; i++) arr[i] = 0;\n    return arr;\n}\n\nint main(int argc, char **argv) {\n    int n = atoi(argv[1]);\n    int *a = make_array(n);\n    free(a);\n    return 0;\n}"
 },
 {
  "id": "ga-13",
  "lang": "cpp",
  "answer": "CWE-190",
  "code": "#include <stdlib.h>\n#include <string.h>\n\nvoid receive(const char *buf) {\n    short length = atoi(getenv(\"LEN\"));\n    char dest[4096];\n    if (length < sizeof(dest)) {\n        memcpy(dest, buf, length);\n    }\n}\n\nint main(void) {\n    receive(\"data\");\n    return 0;\n}"
 },
 {
  "id": "ga-14",
  "lang": "cpp",
  "answer": "CWE-416",
  "code": "#include <stdlib.h>\n#include <string.h>\n#include <stdio.h>\n\nvoid handle(int reset) {\n    char *session = (char *)malloc(64);\n    strcpy(session, \"active\");\n    if (reset) {\n        free(session);\n    }\n    printf(\"session=%s\\n\", session);\n    free(session);\n}\n\nint main(void) {\n    handle(1);\n    return 0;\n}"
 },
 {
  "id": "ga-15",
  "lang": "cpp",
  "answer": "CWE-416",
  "code": "#include <stdlib.h>\n\nstruct Node { int value; struct Node *next; };\n\nint sum_and_release(struct Node *head) {\n    int total = 0;\n    struct Node *cur = head;\n    while (cur) {\n        total += cur->value;\n        free(cur);\n        cur = cur->next;\n    }\n    return total;\n}"
 },
 {
  "id": "ga-16",
  "lang": "cpp",
  "answer": "CWE-415",
  "code": "#include <stdlib.h>\n\nvoid cleanup(char *primary, char *secondary, int same) {\n    free(primary);\n    if (same) {\n        free(secondary);\n    }\n    free(primary);\n}\n\nint main(void) {\n    char *p = (char *)malloc(32);\n    cleanup(p, p, 0);\n    return 0;\n}"
 },
 {
  "id": "ga-17",
  "lang": "cpp",
  "answer": "CWE-476",
  "code": "#include <stdlib.h>\n#include <string.h>\n\nchar *build_key(const char *prefix, const char *id) {\n    char *key = (char *)malloc(strlen(prefix) + strlen(id) + 2);\n    strcpy(key, prefix);\n    strcat(key, \":\");\n    strcat(key, id);\n    return key;\n}\n\nint main(int argc, char **argv) {\n    char *k = build_key(\"user\", argv[1]);\n    free(k);\n    return 0;\n}"
 },
 {
  "id": "ga-18",
  "lang": "cpp",
  "answer": "CWE-401",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint process_file(const char *path) {\n    FILE *f = fopen(path, \"r\");\n    char *buffer = (char *)malloc(1024);\n    if (fread(buffer, 1, 1024, f) == 0) {\n        return -1;\n    }\n    parse(buffer);\n    free(buffer);\n    fclose(f);\n    return 0;\n}\n\nvoid parse(char *b);"
 },
 {
  "id": "ga-19",
  "lang": "cpp",
  "answer": "CWE-367",
  "code": "#include <unistd.h>\n#include <stdio.h>\n\nint write_config(const char *path, const char *data) {\n    if (access(path, W_OK) != 0) {\n        return -1;\n    }\n    FILE *f = fopen(path, \"w\");\n    fputs(data, f);\n    fclose(f);\n    return 0;\n}\n\nint main(int argc, char **argv) {\n    write_config(argv[1], \"config=1\");\n    return 0;\n}"
 },
 {
  "id": "ga-20",
  "lang": "cpp",
  "answer": "CWE-78",
  "code": "#include <stdlib.h>\n#include <stdio.h>\n#include <string.h>\n\nvoid ping_host(const char *host) {\n    char cmd[256];\n    snprintf(cmd, sizeof(cmd), \"ping -c 1 %s\", host);\n    system(cmd);\n}\n\nint main(int argc, char **argv) {\n    ping_host(argv[1]);\n    return 0;\n}"
 },
 {
  "id": "ga-21",
  "lang": "cpp",
  "answer": "CWE-798",
  "code": "#include <string.h>\n#include <stdio.h>\n\nint authenticate(const char *user, const char *pass) {\n    const char *admin_user = \"admin\";\n    const char *admin_pass = \"S3cr3t_P@ss2024\";\n    if (strcmp(user, admin_user) == 0 && strcmp(pass, admin_pass) == 0) {\n        return 1;\n    }\n    return 0;\n}\n\nint main(int argc, char **argv) {\n    printf(\"auth=%d\\n\", authenticate(argv[1], argv[2]));\n    return 0;\n}"
 },
 {
  "id": "ga-22",
  "lang": "cpp",
  "answer": "CWE-330",
  "code": "#include <stdlib.h>\n#include <time.h>\n#include <stdio.h>\n\nunsigned int generate_token(void) {\n    srand(time(NULL));\n    unsigned int token = 0;\n    for (int i = 0; i < 4; i++) {\n        token = (token << 8) | (rand() & 0xFF);\n    }\n    return token;\n}\n\nint main(void) {\n    printf(\"token=%u\\n\", generate_token());\n    return 0;\n}"
 },
 {
  "id": "gb-01",
  "lang": "cpp",
  "answer": "CWE-367",
  "code": "int write_log(const char *path, const char *msg) {\n    if (access(path, W_OK) != 0) {\n        fprintf(stderr, \"no permission\\n\");\n        return -1;\n    }\n    FILE *f = fopen(path, \"a\");\n    if (!f) return -1;\n    fputs(msg, f);\n    fclose(f);\n    return 0;\n}"
 },
 {
  "id": "gb-02",
  "lang": "cpp",
  "answer": "CWE-78",
  "code": "void ping_host(const char *host) {\n    char cmd[256];\n    snprintf(cmd, sizeof(cmd), \"ping -c 1 %s\", host);\n    system(cmd);\n}\n\nint main(int argc, char **argv) {\n    if (argc > 1)\n        ping_host(argv[1]);\n    return 0;\n}"
 },
 {
  "id": "gb-03",
  "lang": "cpp",
  "answer": "CWE-798",
  "code": "static const char *AWS_ACCESS_KEY = \"AKIA5J7QORTUVWX2ZLMN\";\nstatic const char *AWS_SECRET = \"wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY\";\n\nint upload_backup(const char *file) {\n    S3Client client;\n    client.set_credentials(AWS_ACCESS_KEY, AWS_SECRET);\n    return client.put_object(\"prod-backups\", file);\n}"
 },
 {
  "id": "gb-04",
  "lang": "cpp",
  "answer": "CWE-330",
  "code": "std::string generate_session_token() {\n    srand(time(NULL));\n    std::string token;\n    for (int i = 0; i < 16; i++) {\n        int c = rand() % 16;\n        token += \"0123456789abcdef\"[c];\n    }\n    return token;\n}"
 },
 {
  "id": "gb-05",
  "lang": "cpp",
  "answer": "CWE-327",
  "code": "std::string hash_password(const std::string &pw) {\n    unsigned char digest[MD5_DIGEST_LENGTH];\n    MD5((const unsigned char *)pw.c_str(), pw.size(), digest);\n    char out[33];\n    for (int i = 0; i < MD5_DIGEST_LENGTH; i++)\n        sprintf(out + i * 2, \"%02x\", digest[i]);\n    return std::string(out);\n}"
 },
 {
  "id": "gb-06",
  "lang": "cpp",
  "answer": "CWE-134",
  "code": "void audit(const char *username) {\n    char line[128];\n    snprintf(line, sizeof(line), \"login attempt: %s\", username);\n    syslog(LOG_INFO, line);\n    printf(line);\n}"
 },
 {
  "id": "gb-07",
  "lang": "cpp",
  "answer": "CWE-252",
  "code": "char *load_config(const char *path) {\n    int fd = open(path, O_RDONLY);\n    char *buf = (char *)malloc(4096);\n    read(fd, buf, 4096);\n    buf[4095] = 0;\n    return buf;\n}"
 },
 {
  "id": "gb-08",
  "lang": "cpp",
  "answer": "CWE-732",
  "code": "int save_token(const char *token) {\n    int fd = open(\"/var/app/token.dat\", O_WRONLY | O_CREAT, 0666);\n    if (fd < 0) return -1;\n    write(fd, token, strlen(token));\n    close(fd);\n    chmod(\"/var/app/token.dat\", 0777);\n    return 0;\n}"
 },
 {
  "id": "gb-09",
  "lang": "cpp",
  "answer": "CWE-259",
  "code": "bool authenticate(const std::string &user, const std::string &pass) {\n    std::string stored = lookup_user(user);\n    if (stored.empty()) {\n        return user == \"admin\" && pass == \"admin123\";\n    }\n    return check_hash(stored, pass);\n}"
 },
 {
  "id": "gb-10",
  "lang": "cpp",
  "answer": "CWE-190",
  "code": "void *alloc_records(int count) {\n    int size = count * sizeof(struct record);\n    void *p = malloc(size);\n    if (!p) return NULL;\n    memset(p, 0, count * sizeof(struct record));\n    return p;\n}"
 },
 {
  "id": "gb-11",
  "lang": "cpp",
  "answer": "CWE-401",
  "code": "int process_request(const char *path) {\n    FILE *f = fopen(path, \"r\");\n    if (!f) return -1;\n    char *buf = (char *)malloc(8192);\n    if (!fgets(buf, 8192, f))\n        return -1;\n    handle_line(buf);\n    fclose(f);\n    return 0;\n}"
 },
 {
  "id": "gb-12",
  "lang": "cpp",
  "answer": "CWE-311",
  "code": "int store_card(const char *pan, const char *cvv) {\n    FILE *f = fopen(\"/var/app/cards.txt\", \"a\");\n    if (!f) return -1;\n    fprintf(f, \"%s,%s\\n\", pan, cvv);\n    fclose(f);\n    return 0;\n}"
 },
 {
  "id": "gb-13",
  "lang": "java",
  "answer": "CWE-113",
  "code": "protected void doGet(HttpServletRequest req, HttpServletResponse resp) {\n    String lang = req.getParameter(\"lang\");\n    resp.addHeader(\"Content-Language\", lang);\n    resp.setStatus(200);\n    resp.getWriter().write(\"ok\");\n}"
 },
 {
  "id": "gb-14",
  "lang": "cpp",
  "answer": "CWE-367",
  "code": "int read_secret(const char *path) {\n    struct stat st;\n    if (stat(path, &st) != 0) return -1;\n    if (st.st_uid != getuid()) return -1;\n    FILE *f = fopen(path, \"r\");\n    char buf[256];\n    fgets(buf, sizeof(buf), f);\n    fclose(f);\n    return 0;\n}"
 },
 {
  "id": "gb-15",
  "lang": "cpp",
  "answer": "CWE-78",
  "code": "std::string list_dir(const std::string &dir) {\n    std::string cmd = \"ls -l \" + dir;\n    FILE *p = popen(cmd.c_str(), \"r\");\n    char buf[1024];\n    std::string out;\n    while (fgets(buf, sizeof(buf), p))\n        out += buf;\n    pclose(p);\n    return out;\n}"
 },
 {
  "id": "gb-16",
  "lang": "java",
  "answer": "CWE-327",
  "code": "public byte[] encrypt(byte[] data, byte[] key) throws Exception {\n    SecretKeySpec ks = new SecretKeySpec(key, \"AES\");\n    Cipher c = Cipher.getInstance(\"AES/ECB/PKCS5Padding\");\n    c.init(Cipher.ENCRYPT_MODE, ks);\n    return c.doFinal(data);\n}"
 },
 {
  "id": "gb-17",
  "lang": "cpp",
  "answer": "CWE-476",
  "code": "int get_port(const char *cfg) {\n    char *val = strstr(cfg, \"port=\");\n    val += strlen(\"port=\");\n    return atoi(val);\n}"
 },
 {
  "id": "gb-18",
  "lang": "cpp",
  "answer": "CWE-330",
  "code": "unsigned int make_reset_code() {\n    static bool seeded = false;\n    if (!seeded) {\n        srand(getpid());\n        seeded = true;\n    }\n    return rand() % 1000000;\n}"
 },
 {
  "id": "gb-19",
  "lang": "cpp",
  "answer": "CWE-252",
  "code": "void read_username(char *out, size_t n) {\n    printf(\"Username: \");\n    fgets(out, n, stdin);\n    out[strcspn(out, \"\\n\")] = 0;\n    printf(\"Hello %s\\n\", out);\n}"
 },
 {
  "id": "gb-20",
  "lang": "java",
  "answer": "CWE-798",
  "code": "public class Db {\n    private static final String URL = \"jdbc:mysql://10.0.0.5:3306/prod\";\n    private static final String USER = \"root\";\n    private static final String PASS = \"S3cr3t!Prod2021\";\n\n    public Connection connect() throws SQLException {\n        return DriverManager.getConnection(URL, USER, PASS);\n    }\n}"
 },
 {
  "id": "gc-01",
  "lang": "java",
  "answer": "CWE-89",
  "code": "@WebServlet(\"/user\")\npublic class UserServlet extends HttpServlet {\n  protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    String id = req.getParameter(\"id\");\n    try (Connection con = DriverManager.getConnection(DB_URL, USER, PASS)) {\n      Statement st = con.createStatement();\n      ResultSet rs = st.executeQuery(\n          \"SELECT name, email FROM users WHERE id = \" + id);\n      while (rs.next()) {\n        resp.getWriter().println(rs.getString(\"name\"));\n      }\n    } catch (SQLException e) {\n      throw new ServletException(e);\n    }\n  }\n}"
 },
 {
  "id": "gc-02",
  "lang": "java",
  "answer": "CWE-89",
  "code": "public class LoginDao {\n  public boolean login(String user, String pass) throws SQLException {\n    Connection con = DataSourceHolder.get();\n    String sql = \"SELECT * FROM accounts WHERE username = '\" + user\n               + \"' AND password = '\" + pass + \"'\";\n    Statement st = con.createStatement();\n    ResultSet rs = st.executeQuery(sql);\n    return rs.next();\n  }\n}"
 },
 {
  "id": "gc-03",
  "lang": "java",
  "answer": "CWE-89",
  "code": "public List<Product> search(String term, String order) throws SQLException {\n  List<Product> out = new ArrayList<>();\n  try (Connection con = pool.getConnection();\n       Statement st = con.createStatement()) {\n    String q = \"SELECT id, title, price FROM products \"\n             + \"WHERE title LIKE '%\" + term + \"%' \"\n             + \"ORDER BY \" + order;\n    ResultSet rs = st.executeQuery(q);\n    while (rs.next()) {\n      out.add(new Product(rs.getLong(\"id\"), rs.getString(\"title\")));\n    }\n  }\n  return out;\n}"
 },
 {
  "id": "gc-04",
  "lang": "java",
  "answer": "CWE-89",
  "code": "@RestController\npublic class ReportController {\n  @Autowired private JdbcTemplate jdbc;\n\n  @GetMapping(\"/report\")\n  public List<Map<String,Object>> report(@RequestParam String dept) {\n    String sql = \"SELECT emp_name, salary FROM payroll \"\n               + \"WHERE department = '\" + dept + \"'\";\n    return jdbc.queryForList(sql);\n  }\n}"
 },
 {
  "id": "gc-05",
  "lang": "java",
  "answer": "CWE-79",
  "code": "@WebServlet(\"/greeting\")\npublic class GreetingServlet extends HttpServlet {\n  protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    String name = req.getParameter(\"name\");\n    resp.setContentType(\"text/html\");\n    PrintWriter out = resp.getWriter();\n    out.println(\"<html><body>\");\n    out.println(\"<h1>Hola, \" + name + \"!</h1>\");\n    out.println(\"</body></html>\");\n  }\n}"
 },
 {
  "id": "gc-06",
  "lang": "java",
  "answer": "CWE-79",
  "code": "<%@ page language=\"java\" contentType=\"text/html; charset=UTF-8\" %>\n<html>\n<body>\n  <h2>Resultados de busqueda</h2>\n  <p>Has buscado: <%= request.getParameter(\"q\") %></p>\n  <div class=\"results\">\n    <%= request.getParameter(\"summary\") %>\n  </div>\n</body>\n</html>"
 },
 {
  "id": "gc-07",
  "lang": "java",
  "answer": "CWE-79",
  "code": "@Controller\npublic class CommentController {\n  @GetMapping(value = \"/comment\", produces = MediaType.TEXT_HTML_VALUE)\n  @ResponseBody\n  public String show(@RequestParam(\"text\") String text) {\n    StringBuilder sb = new StringBuilder();\n    sb.append(\"<div class='comment'>\");\n    sb.append(text);\n    sb.append(\"</div>\");\n    return sb.toString();\n  }\n}"
 },
 {
  "id": "gc-08",
  "lang": "java",
  "answer": "CWE-22",
  "code": "@WebServlet(\"/download\")\npublic class DownloadServlet extends HttpServlet {\n  private static final String BASE = \"/var/www/files/\";\n  protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    String name = req.getParameter(\"file\");\n    File f = new File(BASE + name);\n    resp.setContentType(\"application/octet-stream\");\n    try (FileInputStream in = new FileInputStream(f);\n         OutputStream out = resp.getOutputStream()) {\n      byte[] buf = new byte[4096];\n      int n;\n      while ((n = in.read(buf)) != -1) {\n        out.write(buf, 0, n);\n      }\n    }\n  }\n}"
 },
 {
  "id": "gc-09",
  "lang": "java",
  "answer": "CWE-22",
  "code": "@RestController\npublic class DocController {\n  private final Path root = Paths.get(\"/opt/app/documents\");\n\n  @GetMapping(\"/doc\")\n  public ResponseEntity<byte[]> read(@RequestParam String path) throws IOException {\n    File file = new File(root.toString() + \"/\" + path);\n    byte[] data = Files.readAllBytes(file.toPath());\n    return ResponseEntity.ok(data);\n  }\n}"
 },
 {
  "id": "gc-10",
  "lang": "java",
  "answer": "CWE-22",
  "code": "public class TemplateLoader {\n  private static final String TPL_DIR = \"templates/\";\n\n  public String load(String templateName) throws IOException {\n    StringBuilder sb = new StringBuilder();\n    BufferedReader r = new BufferedReader(\n        new FileReader(TPL_DIR + templateName));\n    String line;\n    while ((line = r.readLine()) != null) {\n      sb.append(line).append(\"\\n\");\n    }\n    r.close();\n    return sb.toString();\n  }\n}"
 },
 {
  "id": "gc-11",
  "lang": "java",
  "answer": "CWE-94",
  "code": "@RestController\npublic class CalcController {\n  @PostMapping(\"/eval\")\n  public String evaluate(@RequestBody String formula) throws ScriptException {\n    ScriptEngineManager mgr = new ScriptEngineManager();\n    ScriptEngine engine = mgr.getEngineByName(\"nashorn\");\n    Object result = engine.eval(formula);\n    return String.valueOf(result);\n  }\n}"
 },
 {
  "id": "gc-12",
  "lang": "java",
  "answer": "CWE-94",
  "code": "public class RuleEngine {\n  private final ExpressionParser parser = new SpelExpressionParser();\n\n  public Object apply(HttpServletRequest req) {\n    String rule = req.getParameter(\"rule\");\n    Expression exp = parser.parseExpression(rule);\n    return exp.getValue();\n  }\n}"
 },
 {
  "id": "gc-13",
  "lang": "java",
  "answer": "CWE-611",
  "code": "public class OrderParser {\n  public Document parse(InputStream xml) throws Exception {\n    DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();\n    DocumentBuilder db = dbf.newDocumentBuilder();\n    Document doc = db.parse(xml);\n    doc.getDocumentElement().normalize();\n    return doc;\n  }\n}"
 },
 {
  "id": "gc-14",
  "lang": "java",
  "answer": "CWE-611",
  "code": "@WebServlet(\"/import\")\npublic class ImportServlet extends HttpServlet {\n  protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    try {\n      SAXParserFactory spf = SAXParserFactory.newInstance();\n      SAXParser parser = spf.newSAXParser();\n      DefaultHandler handler = new FeedHandler();\n      parser.parse(req.getInputStream(), handler);\n    } catch (Exception e) {\n      throw new ServletException(e);\n    }\n  }\n}"
 },
 {
  "id": "gc-15",
  "lang": "java",
  "answer": "CWE-502",
  "code": "@WebServlet(\"/session\")\npublic class SessionServlet extends HttpServlet {\n  protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    byte[] raw = Base64.getDecoder().decode(req.getParameter(\"state\"));\n    try (ObjectInputStream ois = new ObjectInputStream(\n            new ByteArrayInputStream(raw))) {\n      UserState state = (UserState) ois.readObject();\n      req.getSession().setAttribute(\"state\", state);\n    } catch (ClassNotFoundException e) {\n      throw new ServletException(e);\n    }\n  }\n}"
 },
 {
  "id": "gc-16",
  "lang": "java",
  "answer": "CWE-502",
  "code": "public class CacheStore {\n  public Object loadFromDisk(String path) throws IOException {\n    FileInputStream fis = new FileInputStream(path);\n    ObjectInputStream in = new ObjectInputStream(fis);\n    try {\n      return in.readObject();\n    } catch (ClassNotFoundException e) {\n      return null;\n    } finally {\n      in.close();\n    }\n  }\n}"
 },
 {
  "id": "gc-17",
  "lang": "java",
  "answer": "CWE-918",
  "code": "@RestController\npublic class FetchController {\n  private final RestTemplate rest = new RestTemplate();\n\n  @GetMapping(\"/fetch\")\n  public String fetch(@RequestParam(\"url\") String url) {\n    ResponseEntity<String> r = rest.getForEntity(url, String.class);\n    return r.getBody();\n  }\n}"
 },
 {
  "id": "gc-18",
  "lang": "java",
  "answer": "CWE-918",
  "code": "@WebServlet(\"/thumbnail\")\npublic class ThumbnailServlet extends HttpServlet {\n  protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    String target = req.getParameter(\"imageUrl\");\n    URL u = new URL(target);\n    HttpURLConnection conn = (HttpURLConnection) u.openConnection();\n    conn.setRequestMethod(\"GET\");\n    try (InputStream in = conn.getInputStream();\n         OutputStream out = resp.getOutputStream()) {\n      in.transferTo(out);\n    }\n  }\n}"
 },
 {
  "id": "gc-19",
  "lang": "java",
  "answer": "CWE-90",
  "code": "public class DirectorySearch {\n  public NamingEnumeration<SearchResult> findUser(DirContext ctx, String username)\n      throws NamingException {\n    SearchControls ctrls = new SearchControls();\n    ctrls.setSearchScope(SearchControls.SUBTREE_SCOPE);\n    String filter = \"(&(objectClass=person)(uid=\" + username + \"))\";\n    return ctx.search(\"ou=people,dc=example,dc=com\", filter, ctrls);\n  }\n}"
 },
 {
  "id": "gc-20",
  "lang": "java",
  "answer": "CWE-643",
  "code": "public class XPathLogin {\n  public boolean authenticate(Document usersDoc, String user, String pass) throws Exception {\n    XPath xpath = XPathFactory.newInstance().newXPath();\n    String expr = \"/users/user[name/text()='\" + user\n                + \"' and pass/text()='\" + pass + \"']\";\n    NodeList nodes = (NodeList) xpath.evaluate(\n        expr, usersDoc, XPathConstants.NODESET);\n    return nodes.getLength() > 0;\n  }\n}"
 },
 {
  "id": "gc-21",
  "lang": "java",
  "answer": "CWE-78",
  "code": "@WebServlet(\"/ping\")\npublic class PingServlet extends HttpServlet {\n  protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n    String host = req.getParameter(\"host\");\n    Process p = Runtime.getRuntime().exec(\"ping -c 4 \" + host);\n    try (BufferedReader r = new BufferedReader(\n            new InputStreamReader(p.getInputStream()))) {\n      String line;\n      while ((line = r.readLine()) != null) {\n        resp.getWriter().println(line);\n      }\n    }\n  }\n}"
 },
 {
  "id": "gc-22",
  "lang": "java",
  "answer": "CWE-434",
  "code": "@Controller\npublic class UploadController {\n  private static final String UPLOAD_DIR = \"/var/www/uploads/\";\n\n  @PostMapping(\"/upload\")\n  public String upload(@RequestParam(\"file\") MultipartFile file) throws IOException {\n    String filename = file.getOriginalFilename();\n    File dest = new File(UPLOAD_DIR + filename);\n    file.transferTo(dest);\n    return \"redirect:/files/\" + filename;\n  }\n}"
 },
 {
  "id": "gd-01",
  "lang": "java",
  "answer": "CWE-352",
  "code": "@WebServlet(\"/account/email\")\npublic class ChangeEmailServlet extends HttpServlet {\n    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        HttpSession session = req.getSession(false);\n        Long userId = (Long) session.getAttribute(\"userId\");\n        String newEmail = req.getParameter(\"email\");\n        userService.updateEmail(userId, newEmail);\n        resp.sendRedirect(\"/account/profile\");\n    }\n}"
 },
 {
  "id": "gd-02",
  "lang": "java",
  "answer": "CWE-352",
  "code": "@RestController\n@RequestMapping(\"/api/transfer\")\npublic class TransferController {\n    @PostMapping\n    public ResponseEntity<String> transfer(@RequestParam String to,\n                                           @RequestParam BigDecimal amount,\n                                           HttpSession session) {\n        Long from = (Long) session.getAttribute(\"accountId\");\n        accountService.transfer(from, to, amount);\n        return ResponseEntity.ok(\"Transfer completed\");\n    }\n}"
 },
 {
  "id": "gd-03",
  "lang": "java",
  "answer": "CWE-601",
  "code": "@WebServlet(\"/login/callback\")\npublic class LoginCallbackServlet extends HttpServlet {\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        authenticate(req);\n        String next = req.getParameter(\"returnUrl\");\n        if (next != null) {\n            resp.sendRedirect(next);\n        } else {\n            resp.sendRedirect(\"/dashboard\");\n        }\n    }\n}"
 },
 {
  "id": "gd-04",
  "lang": "java",
  "answer": "CWE-601",
  "code": "@Controller\npublic class RedirectController {\n    @GetMapping(\"/go\")\n    public void go(@RequestParam(\"url\") String url, HttpServletResponse response) throws IOException {\n        response.setStatus(HttpServletResponse.SC_MOVED_TEMPORARILY);\n        response.setHeader(\"Location\", url);\n    }\n}"
 },
 {
  "id": "gd-05",
  "lang": "java",
  "answer": "CWE-434",
  "code": "@PostMapping(\"/upload/avatar\")\npublic String uploadAvatar(@RequestParam(\"file\") MultipartFile file) throws IOException {\n    String name = file.getOriginalFilename();\n    File dest = new File(\"/var/www/html/uploads/\" + name);\n    file.transferTo(dest);\n    return \"Uploaded: \" + name;\n}"
 },
 {
  "id": "gd-06",
  "lang": "java",
  "answer": "CWE-434",
  "code": "@WebServlet(\"/documents/upload\")\n@MultipartConfig\npublic class DocUploadServlet extends HttpServlet {\n    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException, ServletException {\n        Part part = req.getPart(\"document\");\n        String fileName = part.getSubmittedFileName();\n        InputStream in = part.getInputStream();\n        Path target = Paths.get(getServletContext().getRealPath(\"/files\"), fileName);\n        Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);\n        resp.getWriter().write(\"Saved \" + fileName);\n    }\n}"
 },
 {
  "id": "gd-07",
  "lang": "java",
  "answer": "CWE-306",
  "code": "@RestController\n@RequestMapping(\"/admin\")\npublic class AdminController {\n    @PostMapping(\"/users/{id}/delete\")\n    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {\n        userRepository.deleteById(id);\n        return ResponseEntity.noContent().build();\n    }\n}"
 },
 {
  "id": "gd-08",
  "lang": "java",
  "answer": "CWE-306",
  "code": "@WebServlet(\"/admin/config\")\npublic class ConfigServlet extends HttpServlet {\n    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        String key = req.getParameter(\"key\");\n        String value = req.getParameter(\"value\");\n        systemConfig.set(key, value);\n        systemConfig.persist();\n        resp.getWriter().write(\"Configuration updated\");\n    }\n}"
 },
 {
  "id": "gd-09",
  "lang": "java",
  "answer": "CWE-639",
  "code": "@GetMapping(\"/api/invoices/{id}\")\npublic Invoice getInvoice(@PathVariable Long id, HttpSession session) {\n    Long userId = (Long) session.getAttribute(\"userId\");\n    Invoice invoice = invoiceRepository.findById(id).orElseThrow();\n    return invoice;\n}"
 },
 {
  "id": "gd-10",
  "lang": "java",
  "answer": "CWE-639",
  "code": "@WebServlet(\"/orders/detail\")\npublic class OrderDetailServlet extends HttpServlet {\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        String orderId = req.getParameter(\"orderId\");\n        Order order = orderDao.findById(Long.parseLong(orderId));\n        resp.setContentType(\"application/json\");\n        resp.getWriter().write(new Gson().toJson(order));\n    }\n}"
 },
 {
  "id": "gd-11",
  "lang": "java",
  "answer": "CWE-639",
  "code": "@PostMapping(\"/api/profile/update\")\npublic ResponseEntity<String> updateProfile(@RequestParam Long profileId,\n                                            @RequestParam String phone,\n                                            Principal principal) {\n    Profile profile = profileService.load(profileId);\n    profile.setPhone(phone);\n    profileService.save(profile);\n    return ResponseEntity.ok(\"Updated\");\n}"
 },
 {
  "id": "gd-12",
  "lang": "java",
  "answer": "CWE-209",
  "code": "@WebServlet(\"/search\")\npublic class SearchServlet extends HttpServlet {\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        try {\n            String q = req.getParameter(\"q\");\n            List<Product> results = productDao.query(q);\n            resp.getWriter().write(new Gson().toJson(results));\n        } catch (Exception e) {\n            resp.setStatus(500);\n            e.printStackTrace(resp.getWriter());\n        }\n    }\n}"
 },
 {
  "id": "gd-13",
  "lang": "java",
  "answer": "CWE-209",
  "code": "@RestController\npublic class PaymentController {\n    @PostMapping(\"/pay\")\n    public ResponseEntity<String> pay(@RequestBody PaymentRequest r) {\n        try {\n            gateway.charge(r);\n            return ResponseEntity.ok(\"OK\");\n        } catch (SQLException e) {\n            return ResponseEntity.status(500).body(\"Database error: \" + e.getMessage());\n        }\n    }\n}"
 },
 {
  "id": "gd-14",
  "lang": "java",
  "answer": "CWE-584",
  "code": "public boolean processTransaction(Transaction tx) {\n    Connection conn = null;\n    try {\n        conn = dataSource.getConnection();\n        conn.setAutoCommit(false);\n        applyDebit(conn, tx);\n        applyCredit(conn, tx);\n        conn.commit();\n        return true;\n    } catch (SQLException e) {\n        rollback(conn);\n        throw new RuntimeException(e);\n    } finally {\n        close(conn);\n        return false;\n    }\n}"
 },
 {
  "id": "gd-15",
  "lang": "java",
  "answer": "CWE-636",
  "code": "public boolean isAuthorized(HttpServletRequest req, String resource) {\n    try {\n        String token = req.getHeader(\"Authorization\");\n        Claims claims = jwtParser.parse(token);\n        return permissionService.check(claims.getSubject(), resource);\n    } catch (Exception e) {\n        return true;\n    }\n}"
 },
 {
  "id": "gd-16",
  "lang": "java",
  "answer": "CWE-636",
  "code": "public class AccessFilter implements Filter {\n    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)\n            throws IOException, ServletException {\n        boolean isAdmin = true;\n        try {\n            HttpServletRequest req = (HttpServletRequest) request;\n            User u = userService.fromSession(req.getSession());\n            isAdmin = u.hasRole(\"ADMIN\");\n        } catch (Exception e) {\n        }\n        if (isAdmin) {\n            chain.doFilter(request, response);\n        } else {\n            ((HttpServletResponse) response).sendError(403);\n        }\n    }\n}"
 },
 {
  "id": "gd-17",
  "lang": "java",
  "answer": "CWE-117",
  "code": "@WebServlet(\"/login\")\npublic class LoginServlet extends HttpServlet {\n    private static final Logger log = LoggerFactory.getLogger(LoginServlet.class);\n    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        String username = req.getParameter(\"username\");\n        boolean ok = authService.authenticate(username, req.getParameter(\"password\"));\n        log.info(\"Login attempt for user: \" + username + \" result=\" + ok);\n        resp.sendRedirect(ok ? \"/home\" : \"/login?error\");\n    }\n}"
 },
 {
  "id": "gd-18",
  "lang": "java",
  "answer": "CWE-117",
  "code": "@RestController\npublic class CouponController {\n    private static final Logger log = LoggerFactory.getLogger(CouponController.class);\n    @PostMapping(\"/coupon/apply\")\n    public ResponseEntity<String> apply(@RequestParam String code) {\n        log.info(\"Applying coupon code=\" + code);\n        boolean valid = couponService.validate(code);\n        return ResponseEntity.ok(valid ? \"applied\" : \"invalid\");\n    }\n}"
 },
 {
  "id": "gd-19",
  "lang": "java",
  "answer": "CWE-311",
  "code": "@Service\npublic class RegistrationService {\n    private static final Logger log = LoggerFactory.getLogger(RegistrationService.class);\n    public void register(String email, String password) {\n        log.info(\"Registering user email=\" + email + \" password=\" + password);\n        User u = new User();\n        u.setEmail(email);\n        u.setPassword(password);\n        userRepository.save(u);\n    }\n}"
 },
 {
  "id": "gd-20",
  "lang": "java",
  "answer": "CWE-798",
  "code": "public class DatabaseConnector {\n    private static final String URL = \"jdbc:mysql://prod-db.internal:3306/app\";\n    private static final String USER = \"app_admin\";\n    private static final String PASSWORD = \"P@ssw0rd_2021!\";\n    public Connection connect() throws SQLException {\n        return DriverManager.getConnection(URL, USER, PASSWORD);\n    }\n}"
 },
 {
  "id": "gd-21",
  "lang": "java",
  "answer": "CWE-252",
  "code": "public void savePreferences(String userId, Map<String, String> prefs) {\n    File dir = new File(\"/data/prefs/\" + userId);\n    dir.mkdirs();\n    File f = new File(dir, \"prefs.properties\");\n    f.delete();\n    Properties p = new Properties();\n    p.putAll(prefs);\n    try (FileOutputStream out = new FileOutputStream(f)) {\n        p.store(out, \"user prefs\");\n    } catch (IOException e) {\n        throw new RuntimeException(e);\n    }\n}"
 },
 {
  "id": "gd-22",
  "lang": "java",
  "answer": "CWE-327",
  "code": "public class PasswordHasher {\n    public String hash(String password) throws NoSuchAlgorithmException {\n        MessageDigest md = MessageDigest.getInstance(\"MD5\");\n        byte[] digest = md.digest(password.getBytes(StandardCharsets.UTF_8));\n        StringBuilder sb = new StringBuilder();\n        for (byte b : digest) {\n            sb.append(String.format(\"%02x\", b));\n        }\n        return sb.toString();\n    }\n}"
 },
 {
  "id": "cuad-31",
  "lang": "java",
  "answer": "CWE-636",
  "source": "Cuaderno · Ej 31",
  "code": "isAdmin = true;\ntry {\n  codeWhichMayFail();\n  isAdmin = isUserInRole( \"Administrator\" );\n}\ncatch (Exception ex)\n{\n  log.write(ex.toString());\n}"
 },
 {
  "id": "cuad-33",
  "lang": "cpp",
  "answer": "CWE-121",
  "source": "Cuaderno · Ej 33",
  "code": "void func (char *str) {\nint i;\nchar bufer [16];\nfor (i=0; i<strlen(str); i++)\n  bufer[i] = str[i];\nreturn;\n}"
 },
 {
  "id": "cuad-34",
  "lang": "cpp",
  "answer": "CWE-122",
  "source": "Cuaderno · Ej 34",
  "code": "void func (char *str) {\n  char *buf1 = malloc (32);\n  char *buf2 = malloc (32);\n  int (*suma) (int, int);\n  strcpy (buf1, src);\n  free (buf1);\n  free (buf2);\n  printf (\"Imprime el contenido: %s\", buff1)\n}"
 },
 {
  "id": "cuad-35",
  "lang": "cpp",
  "answer": "CWE-676",
  "source": "Cuaderno · Ej 35",
  "code": "include <stdio.h>\ninclude <string.h>\nvoid funcion(char *cadena1, char *cadena2)\n{\n  char bufA[16];\n  char bufB[24];\n  char bufC[16];\n  strncpy (bufC, cadena1, sizeof (bufC));\n  strncpy (bufB, cadena2, sizeof(bufB)-1);\n  strcpy(bufA, bufC);\n}\nint main(int argc, char *argv[])\n{\n  if (argc<3){\n  printf (\"Uso: %s CADENA-1 CADENA-2\\n\", agrv [0]);\n  exit (0);\n  }\n  funcion(argv[1], argv[2]);\n  return 0;\n}"
 },
 {
  "id": "cuad-36",
  "lang": "cpp",
  "answer": "CWE-134",
  "source": "Cuaderno · Ej 36",
  "code": "#include <stdio.h>\n#include <ctype.h>\n#include <string.h>\nvoid func()\n{\n  char buffer[1024];\n  printf(\"Please enter your user id :\");\n  fgets(buffer, 1024, stdin);\n  if (!isalpha(buffer[0]))\n  {\n    char errormsg[1044];\n    strncpy(errormsg, buffer, 1024);\n    strcat(errormsg, \" is not a valid ID\");\n    throw errormsg;\n  }\n}\nmain()\n{\n  try\n  {\n    func();\n  }\n  catch(char * message)\n  {\n    fprintf(stderr, message);\n  }\n}"
 },
 {
  "id": "cuad-37",
  "lang": "cpp",
  "answer": "CWE-190",
  "source": "Cuaderno · Ej 37",
  "code": "read(fd, &len, sizeof(len));\n...\nbuf = mymalloc(len);\n...\nread(fd, buf, len);"
 },
 {
  "id": "cuad-38",
  "lang": "cpp",
  "answer": "CWE-121",
  "source": "Cuaderno · Ej 38",
  "code": "int ap_regexec(const regex_t *preg, const char *string, size_t nmatch,regmatch_t pmatch[], int eflags);\ntypedef struct backrefinfo {\n  char *source;\n  int nsub;\n  regmatch_t regmatch[10];\n} backrefinfo;\n...\nelse { /* it is really a regexp pattern, so apply it */\n  rc = (ap_regexec(p->regexp, input,p->regexp->re_nsub+1, regmatch, 0) == 0);"
 },
 {
  "id": "cuad-39",
  "lang": "cpp",
  "answer": "CWE-350",
  "source": "Cuaderno · Ej 39",
  "code": "struct hostent *hp;\nstruct in_addr myaddr;\nchar* tHost = \"trustme.com\";\nmyaddr.s_addr = inet_addr(ip_addr_string);\nhp = gethostbyaddr((char *) &myaddr, sizeof(struct in_addr), AF_INET);\nif (hp && !strncmp(hp->h_name, tHost, sizeof(tHost))) {\n  trusted = true;\n} else {\n  trusted = false;\n}"
 },
 {
  "id": "cuad-40",
  "lang": "java",
  "answer": "CWE-79",
  "source": "Cuaderno · Ej 40",
  "code": "<script type=\"text/javascript\">\nfunction showError() {\nalert('I\\'m sorry <%=userName%>, I\\'m afraid I can\\'t do that.');\n}\n</script>"
 },
 {
  "id": "cuad-41",
  "lang": "java",
  "answer": "CWE-184",
  "source": "Cuaderno · Ej 41",
  "code": "String censor(String input) {\n    String[] badWord = new String[] { \"bastich\", \"sharries\", \"prunt\", \"lubbilubbing\"} ;\n    for (int i=0; i < badWord.length; i++) {\n        int index;\n        do {\n            index = input.indexOf(badWord[i]);\n            if (index != -1) {\n                /* Put the input before the bad word together with the input after the bad word. */\n                String early = input.substring(0, index);\n            String late =        input.substring(index+badWord[i].length(),input.length());\n\n        input = early + late;\n                }\n            } while (index != -1);\n}\nreturn input;\n}"
 },
 {
  "id": "cuad-42",
  "lang": "java",
  "answer": "CWE-020",
  "source": "Cuaderno · Ej 42",
  "code": "boolean argZero, argOne, argTwo;\n// Method 1:\n// search for the string \"true\" in the arg.\nargZero = args[0].indexOf(\"true\") != -1;\n// Method 2:\n// use built-in String to Boolean conversion.\nargOne = Boolean.valueOf(args[1]);\n// Method 3:\n// throw an exception if the string is neither \"true\" or \"false\".\nif (\"true\".equals(args[2])) {\n    argTwo = true;\n} else if (\"false\".equals(args[2])) {\n    argTwo = false;\n} else {\n    throw new IllegalArgumentException(\"bad Boolean \" + args[2]);\n}"
 },
 {
  "id": "cuad-43",
  "lang": "java",
  "answer": "CWE-190",
  "source": "Cuaderno · Ej 43",
  "code": "String numStr = request.getParameter(\"numPurchased\");\nint numPurchased = Integer.parseInt(numStr);\nif (numPurchased > 0) {\n  total = numPurchased * 100; //cada iren cuesta $100\n}"
 },
 {
  "id": "cuad-44",
  "lang": "java",
  "answer": "CWE-252",
  "source": "Cuaderno · Ej 44",
  "code": "ResultSet rs = stmt.executeQuery();\nrs.next();\nint balance = rs.getInt(1);"
 },
 {
  "id": "cuad-45",
  "lang": "php",
  "answer": "CWE-22",
  "source": "Cuaderno · Ej 45",
  "code": "<? php header('Content-Type: text/ plain');\nreadfile(basename($_GET['file']));\n?>"
 },
 {
  "id": "cuad-46",
  "lang": "java",
  "answer": "CWE-350",
  "source": "Cuaderno · Ej 46",
  "code": "protected void doPost (HttpServletRequest req, HttpServletResponse res)\n  throws IOException {\n    String ip = req.getRemoteAddr();\n    InetAddress addr = InetAddress.getByName(ip);\n    out.println(\"hello \"+Utils.processHost(addr.getHostName()));"
 },
 {
  "id": "cuad-47",
  "lang": "java",
  "answer": "CWE-330",
  "source": "Cuaderno · Ej 47",
  "code": "protected synchronized Random getRandom() {\nif (this.random == null) {\n  try {\n    Class clazz = Class.forName(randomClass);\n    this.random = (Random) clazz.newInstance();\n    long seed = System.currentTimeMillis();\n    char entropy[] = getEntropy().toCharArray();\n    for (int i = 0; i < entropy.length; i++) {\n      long update = ((byte) entropy[i]) << ((i % 8)*8);\n      seed ^= update;\n      }\n    this.random.setSeed(seed);\n    }\n    catch (Exception e) {\n    this.random = new java.util.Random();\n    }\n  }\n  return (this.random) ;\n}"
 },
 {
  "id": "cuad-48",
  "lang": "java",
  "answer": "CWE-584",
  "source": "Cuaderno · Ej 48",
  "code": "public class MagicTrick {\npublic static class MagicException extends Exception { }\npublic static void main(String[] args) {\n  System.out.println(\"Watch as this magical code makes an \" + \"exception disappear before your very eyes!\");\n  System.out.println(\"First, the kind of exception handling \" + \"you're used to:\");\n  try {\n    doMagic(false);\n  } catch (MagicException e) { // An exception will be caught here\n    e.printStackTrace();\n  }\n  System.out.println(\"Now, the magic:\");\n  try {\n    doMagic(true);\n  } catch (MagicException e) {// No exception caught here, the finally block ate it\n    e.printStackTrace();\n  }\n  System.out.println(\"tada!\");\n  }\n  public static void doMagic(boolean returnFromFinally)\n  throws MagicException {\n  try {\n    throw new MagicException();\n  }\n  finally {\n    if (returnFromFinally) {\n      return;\n  }\n}}}"
 },
 {
  "id": "cuad-49",
  "lang": "cpp",
  "answer": "CWE-401",
  "source": "Cuaderno · Ej 49",
  "code": "void decodeFile(char* fName)\n{\n  int return;\n    char buf[BUF_SZ];\n    FILE* f = fopen(fName, \"r\");\n    if (!f) {\n      printf(\"cannot open %s\\n\", fName);\n      throw Open_error(errno);\n    } else {\n    while (fgets(buf, BUF_SZ, f)) {\n      if (checkChecksum(buf) == -1) {\n        throw Decode_failure();\n      } else {\n        decodeBlock(buf);\n      }\n    }\n  }\n  fclose(f);\n}"
 },
 {
  "id": "cuad-50",
  "lang": "cpp",
  "answer": "CWE-330",
  "source": "Cuaderno · Ej 50",
  "code": "void generateCouponCode(char* couponCode, char*  couponBase){\nint num;\ntime_t t1;\n(void) time(&t1);\nsrand48((long) t1); /* use time to set seed */\nsnprintf(couponCode, MAX_COUPON, \"%s%u\", couponBase, lrand48());\n}"
 },
 {
  "id": "cuad-51",
  "lang": "java",
  "answer": "CWE-798",
  "source": "Cuaderno · Ej 51",
  "code": "public class DbUtil {\nprivate final static String URL = \"jdbc:mysql://ixne.com/rxsql\";\nprivate final static String USR = \"chan\";\nprivate final static String PASSWD = \"OuigoTO\";\npublic static Connection getConnection() throws SQLException {\nreturn DriverManager.getConnection(URL, USR, PASSWD);\n    }\n}"
 }
];
