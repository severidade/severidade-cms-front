<?php
$slug = isset($_GET['slug']) ? preg_replace('/[^a-zA-Z0-9\-_]/', '', $_GET['slug']) : '';
$modoImagem = isset($_GET['img']) && $_GET['img'] === '1';

$protocolo = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? 'portfoliocms.severidade.com.br';
$urlBase = $protocolo . '://' . $host;
$urlPagina = $urlBase . '/projetos/' . $slug;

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

function buscarProjetoPorSlug($slug) {
    if ($slug === '') return null;
    $baseApi = 'https://cms.severidade.com.br/wp-json/wp/v2';
    $dados = buscarJson($baseApi . '/projetos?slug=' . urlencode($slug));

    if (!is_array($dados) || empty($dados[0])) {
        $dados = buscarJson($baseApi . '/projeto?slug=' . urlencode($slug));
    }

    return (is_array($dados) && !empty($dados[0])) ? $dados[0] : null;
}

function obterUrlAvatar($projeto) {
    if (empty($projeto['acf']['imagem_avatar'])) return '';
    $avatar = $projeto['acf']['imagem_avatar'];

    if (is_array($avatar)) {
        $sizes = $avatar['sizes'] ?? [];
        return $sizes['medium_large']
            ?? $sizes['medium']
            ?? ($avatar['url'] ?? '');
    }

    return trim((string) $avatar);
}

$projeto = buscarProjetoPorSlug($slug);
$avatarOriginal = $projeto ? obterUrlAvatar($projeto) : '';

// Modo 1: Entrega a miniatura JPEG leve (< 60 KB) para o crawler
if ($modoImagem) {
    if ($avatarOriginal === '') {
        http_response_code(404);
        exit;
    }

    $ch = curl_init($avatarOriginal);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 8);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    $bytes = curl_exec($ch);
    curl_close($ch);

    if ($bytes && function_exists('imagecreatefromstring')) {
        $src = @imagecreatefromstring($bytes);
        if ($src !== false) {
            $larguraOrig = imagesx($src);
            $alturaOrig = imagesy($src);
            $larguraAlvo = min(600, $larguraOrig);
            $alturaAlvo = (int) round(($alturaOrig / $larguraOrig) * $larguraAlvo);

            $dst = imagecreatetruecolor($larguraAlvo, $alturaAlvo);
            $branco = imagecolorallocate($dst, 255, 255, 255);
            imagefill($dst, 0, 0, $branco);
            imagecopyresampled($dst, $src, 0, 0, 0, 0, $larguraAlvo, $alturaAlvo, $larguraOrig, $alturaOrig);

            header('Content-Type: image/jpeg');
            header('Cache-Control: public, max-age=86400');
            imagejpeg($dst, null, 82);
            imagedestroy($src);
            imagedestroy($dst);
            exit;
        }
    }

    header('Location: ' . $avatarOriginal, true, 302);
    exit;
}

// Modo 2: Entrega as meta tags Open Graph com o slug e a URL da miniatura leve
header('Content-Type: text/html; charset=utf-8');

$titulo = 'Projetos — Marco Severo';
$descricao = $slug !== '' ? $slug : 'Portfólio de Marco Severo';
$imagemCard = '';

if ($projeto) {
    if (!empty($projeto['title']['rendered'])) {
        $titulo = trim(html_entity_decode(strip_tags($projeto['title']['rendered']), ENT_QUOTES, 'UTF-8'));
    }
    $descricao = !empty($projeto['slug']) ? trim($projeto['slug']) : $slug;

    if ($avatarOriginal !== '') {
        $imagemCard = $urlBase . '/og.php?slug=' . urlencode($slug) . '&img=1';
    }
}

$tituloEsc = htmlspecialchars($titulo, ENT_QUOTES, 'UTF-8');
$descricaoEsc = htmlspecialchars($descricao, ENT_QUOTES, 'UTF-8');
$imagemEsc = htmlspecialchars($imagemCard, ENT_QUOTES, 'UTF-8');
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
  <meta property="og:image:type" content="image/jpeg" />
  <meta name="twitter:image" content="<?= $imagemEsc ?>" />
  <?php endif; ?>
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="<?= $tituloEsc ?>" />
  <meta name="twitter:description" content="<?= $descricaoEsc ?>" />
</head>
<body></body>
</html>