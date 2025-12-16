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
$required_fields = ['nome', 'email', 'empresa', 'cargo', 'desafio'];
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
$empresa = htmlspecialchars(trim($data['empresa']));
$cargo = htmlspecialchars(trim($data['cargo']));
$telefone = isset($data['telefone']) ? htmlspecialchars(trim($data['telefone'])) : '';
$setor = isset($data['setor']) ? htmlspecialchars(trim($data['setor'])) : '';
$tamanhoEmpresa = isset($data['tamanhoEmpresa']) ? htmlspecialchars(trim($data['tamanhoEmpresa'])) : '';
$desafio = htmlspecialchars(trim($data['desafio']));
$expectativa = isset($data['expectativa']) ? htmlspecialchars(trim($data['expectativa'])) : '';
$disponibilidade = isset($data['disponibilidade']) ? htmlspecialchars(trim($data['disponibilidade'])) : '';
$observacoes = isset($data['observacoes']) ? htmlspecialchars(trim($data['observacoes'])) : '';

// Configurações do email
$to = 'contato@cactosdigital.com';
$subject = "Nova solicitação de consultoria - $empresa";
$message = "
SOLICITAÇÃO DE CONSULTORIA GRATUITA

DADOS PESSOAIS:
Nome: $nome
E-mail: $email
Telefone: $telefone
Cargo: $cargo

DADOS DA EMPRESA:
Empresa: $empresa
Setor: $setor
Tamanho: $tamanhoEmpresa funcionários

DESAFIOS E EXPECTATIVAS:
Desafio Principal: $desafio
Expectativa: $expectativa

DISPONIBILIDADE:
Melhor horário: $disponibilidade

OBSERVAÇÕES:
$observacoes

---
Solicitado em: " . date('d/m/Y H:i:s') . "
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
    // Log do agendamento (opcional)
    $log_entry = date('Y-m-d H:i:s') . " - Consultoria: $nome ($email) - $empresa\n";
    file_put_contents('agendamentos.log', $log_entry, FILE_APPEND | LOCK_EX);
    
    echo json_encode(['success' => true, 'message' => 'Solicitação enviada com sucesso']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao enviar solicitação']);
}
?>
