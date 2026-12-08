<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function reply($code,$ok,$message){http_response_code($code);echo json_encode(['ok'=>$ok,'message'=>$message]);exit;}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405,false,'POST required');
if (!empty($_POST['website'])) reply(400,false,'Invalid request');
$fields=['name','company','email','country','phone','model','product','material','capacity','plant','message'];
$data=[];foreach($fields as $key){$v=$_POST[$key]??'';if(!is_string($v)||strlen($v)>($key==='message'?16000:800))reply(400,false,'Invalid field');$data[$key]=trim($v);}
foreach(['name','company','email','country'] as $key)if($data[$key]==='')reply(400,false,'Required field missing');
if(!filter_var($data['email'],FILTER_VALIDATE_EMAIL)||preg_match('/[\r\n]/',$data['email']))reply(400,false,'Invalid email');
// Basic per-session throttling; configure host-level spam protection before public launch.
session_start();if(time()-($_SESSION['last_quote']??0)<30)reply(429,false,'Please wait before sending again');
$body="New Ocean Moon website enquiry\n\n";foreach($data as $k=>$v)$body.=ucfirst($k).": ".$v."\n";
$headers=['From'=>'Ocean Moon Website <business@oceanmoontrade.com>','Reply-To'=>$data['email'],'Content-Type'=>'text/plain; charset=UTF-8'];
if(!mail('business@oceanmoontrade.com','Ocean Moon | New equipment enquiry',$body,$headers))reply(503,false,'Mail service unavailable');
$_SESSION['last_quote']=time();reply(200,true,'Accepted for email delivery');
