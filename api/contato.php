<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Verificar se é uma requisição POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
    exit;
}

// Obter dados do corpo da requisição
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Validar dados obrigatórios
$required_fields = ['nome', 'email', 'assunto', 'mensagem'];
foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        http_response_code(400);
        echo json_encode(['error' => "Campo obrigatório: $field"]);
        exit;
    }
}

// Validar email
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'E-mail inválido']);
    exit;
}

// Sanitizar dados
$nome = htmlspecialchars(trim($data['nome']));
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$empresa = isset($data['empresa']) ? htmlspecialchars(trim($data['empresa'])) : '';
$telefone = isset($data['telefone']) ? htmlspecialchars(trim($data['telefone'])) : '';
$assunto = htmlspecialchars(trim($data['assunto']));
$mensagem = htmlspecialchars(trim($data['mensagem']));

// Configurações do email
$to = 'contato@cactosdigital.com';
$subject = "Novo contato via site - $assunto";
$message = "
Nome: $nome
E-mail: $email
Empresa: $empresa
Telefone: $telefone
Assunto: $assunto

Mensagem:
$mensagem

---
Enviado em: " . date('d/m/Y H:i:s') . "
IP: " . $_SERVER['REMOTE_ADDR'] . "
";

$headers = [
    'From: noreply@cactosdigital.com',
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . phpversion(),
    'Content-Type: text/plain; charset=UTF-8'
];

// Enviar email
$mail_sent = mail($to, $subject, $message, implode("\r\n", $headers));

if ($mail_sent) {
    // Log do contato (opcional)
    $log_entry = date('Y-m-d H:i:s') . " - Contato: $nome ($email) - $assunto\n";
    file_put_contents('contatos.log', $log_entry, FILE_APPEND | LOCK_EX);
    
    echo json_encode(['success' => true, 'message' => 'Mensagem enviada com sucesso']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao enviar mensagem']);
}
?>
