<?php
if ($_GET['randomId'] != "W4qNNuw3TRpNHCHhWMo0A0AUBXASDjh0NPqIYHn3UIVmTBhZgYuBywsMhLMQCZEx") {
    echo "Access Denied";
    exit();
}

// display the HTML code:
echo stripslashes($_POST['wproPreviewHTML']);

?>  
