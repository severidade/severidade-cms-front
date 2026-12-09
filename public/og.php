<?php
header('Content-Type: text/html; charset=utf-8');

$slug = isset($_GET['slug']) ? preg_replace('/[^a-zA-Z0-9\-_]/', '', $_GET['slug']) : '';
$protocolo = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? 'portfoliocms.severidade.com.br';
$urlPagina = $protocolo . '://' . $host . '/projetos/' . $slug;

$titulo = 'Projetos — Marco Severo';
$descricao = $slug !== '' ? $slug : 'Portfólio de Marco Severo';
$imagem = '';

function buscarJson($url) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 6);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    $resposta = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($status >= 200 && $status < 300 && $resposta) {
        return json_decode($resposta, true);
    }
    return null;
}

function urlExiste($url) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_NOBODY, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 4);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return ($status >= 200 && $status < 300);
}

if ($slug !== '') {
    $baseApi = 'https://cms.severidade.com.br/wp-json/wp/v2';
    $dados = buscarJson($baseApi . '/projetos?slug=' . urlencode($slug));

    if (!is_array($dados) || empty($dados[0])) {
        $dados = buscarJson($baseApi . '/projeto?slug=' . urlencode($slug));
    }

    if (is_array($dados) && !empty($dados[0])) {
        $projeto = $dados[0];

        if (!empty($projeto['title']['rendered'])) {
            $titulo = trim(html_entity_decode(strip_tags($projeto['title']['rendered']), ENT_QUOTES, 'UTF-8'));
        }

        $descricao = !empty($projeto['slug']) ? trim($projeto['slug']) : $slug;

        if (!empty($projeto['acf']['imagem_avatar'])) {
            $avatar = $projeto['acf']['imagem_avatar'];

            if (is_array($avatar)) {
                $imagem = $avatar['sizes']['thumbnail'] ?? ($avatar['url'] ?? '');
            } else {
                $urlOriginal = trim((string) $avatar);
                $url150 = preg_replace('/(\.[^.?]+)(\?.*)?$/', '-150x150$1$2', $urlOriginal);
                $imagem = ($url150 !== $urlOriginal && urlExiste($url150)) ? $url150 : $urlOriginal;
            }
        }
    }
}

$tituloEsc = htmlspecialchars($titulo, ENT_QUOTES, 'UTF-8');
$descricaoEsc = htmlspecialchars($descricao, ENT_QUOTES, 'UTF-8');
$imagemEsc = htmlspecialchars($imagem, ENT_QUOTES, 'UTF-8');
$urlEsc = htmlspecialchars($urlPagina, ENT_QUOTES, 'UTF-8');
?>
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title><?= $tituloEsc ?></title>
  <meta property="og:site_name" content="Marco Severo" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="<?= $tituloEsc ?>" />
  <meta property="og:description" content="<?= $descricaoEsc ?>" />
  <meta property="og:url" content="<?= $urlEsc ?>" />
  <?php if ($imagemEsc !== ''): ?>
  <meta property="og:image" content="<?= $imagemEsc ?>" />
  <meta property="og:image:secure_url" content="<?= $imagemEsc ?>" />
  <meta property="og:image:width" content="150" />
  <meta property="og:image:height" content="150" />
  <meta name="twitter:image" content="<?= $imagemEsc ?>" />
  <?php endif; ?>
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="<?= $tituloEsc ?>" />
  <meta name="twitter:description" content="<?= $descricaoEsc ?>" />
</head>
<body></body>
</html>