<?
$name = $_POST['name'];
$phone = $_POST['phone'];
$hid_cam = $_POST['hid_cam'];
$out_cam = $_POST['out_cam'];
$inn_cam = $_POST['inn_cam'];
$rot_cam = $_POST['rot_cam'];
$sys_type = $_POST['sys_type'];
$vid_type = $_POST['vid_type'];
$rec_archive = $_POST['rec_archive'];
$sys_montag = $_POST['sys_montag'];
{
$email="video24-7@inbox.ru"; // ----------------------------------------- почта, куда отправляем письмо
$headers  =  'MIME-Version: 1.0' . "\r\n";
$headers .=  'Content-type: text/html; charset=UTF-8' . "\r\n";
$headers .=  'From: zakaz@'.$_SERVER['HTTP_HOST'] . "\r\n"; // ---------------------- адрес отправителя, это заголовок письма, менять не обязательно
$subject    = "[Новый заказ] Системы видеонаблюдения"; // ----------------------------------------- тема письма
$message    = "
<b>1. Сколько камер вы планируете установить?</b>
<br>скрытые: ".$hid_cam."
<br>уличные: ".$out_cam."
<br>внутренние: ".$inn_cam."
<br>поворотные: ".$rot_cam."
<br><b>2. Какую систему видеонаблюдения вы хотите использовать?</b>
<br>".$sys_type."
<br><b>3. Тип видео</b>
<br>".$vid_type."
<br><b>4. Архив записи</b>
<br>".$rec_archive."
<br><b>5. Как вы планируете осуществлять монтаж системы?</b>
<br>".$sys_montag."
<hr>
<br>Имя: ".$name."
<br>Телефон: ".$phone."
<br>Форма: Быстрый расчет стоимости
<br>Ссылка: ".@$_SERVER['HTTP_REFERER']."
<br>IP-адрес посетителя: ".@$_SERVER['REMOTE_ADDR']."
";
$mail=mail($email, $subject, $message, $headers);
if($mail==true){
?>
<html>
<script type="text/javascript">
			setTimeout('location.replace("success")', 0001);
		</script> 
</html>
<?
}else{
    echo "no";
}
}
?>
