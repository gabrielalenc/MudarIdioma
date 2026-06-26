import React from "react";
import "./App.css";

import {useTranslation} from "react-i18next";


function App(){

const {t,i18n}=useTranslation();


function changeLanguage(language){

i18n.changeLanguage(language);

}


// data e número exemplo

const date = new Date();

const number = 1234567.89;


// formatos conforme idioma

const formattedDate =
new Intl.DateTimeFormat(i18n.language)
.format(date);


const formattedNumber =
new Intl.NumberFormat(i18n.language)
.format(number);



return(

<div className="app">


<header className="app-header">


<h1>

{t("app.title")}

</h1>


<p>

{t("app.subtitle")}

</p>


</header>



<p className="select-language">

{t("app.select_language")}

</p>



<button
onClick={()=>changeLanguage("pt-BR")}
>

{t("app.portuguese")}

</button>



<button
onClick={()=>changeLanguage("en-US")}
>

{t("app.english")}

</button>



<h3>

{t("app.date")}: 
{formattedDate}

</h3>



<h3>

{t("app.number")}:

{formattedNumber}

</h3>



</div>


)

}


export default App;