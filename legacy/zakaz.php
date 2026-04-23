<?
$name = $_POST['name'];
$phone = $_POST['phone'];
$emails = $_POST['email'];
$nameform = $_POST['system_info'];
{
$email="video24-7@inbox.ru"; // ----------------------------------------- почта, куда отправляем письмо
$headers  =  'MIME-Version: 1.0' . "\r\n";
$headers .=  'Content-type: text/html; charset=UTF-8' . "\r\n";
$headers .=  'From: zakaz@'.$_SERVER['HTTP_HOST'] . "\r\n"; // ---------------------- адрес отправителя, это заголовок письма, менять не обязательно
$subject    = "[Новый заказ] Системы видеонаблюдения"; // ----------------------------------------- тема письма
$message    = "
<b>Клиент:</b>
<br>Имя: ".$name."
<br>Телефон: ".$phone."
<br>E-mail: ".$emails."
<hr>
<br>Форма: ".$nameform."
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
