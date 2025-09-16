function axrouter(){
    console.log(axhash());
    switch(axhash()) {
			case '': inicio(); break;
			case '#/nosotros': nosotros(); break;
			case '#/cursos': cursos(); break;
			case '#/inscripcion': inscripcion(); break;
			case '#/contacto': contacto(); break;
			case '#/noticias': noticias(); break;
			default: nopage(); break;
		}		
}

function portal(){
    let TK =  `

    <header>
	
    <nav class="axw-8">
        <a onclick="inicio()"><figure style="background-image:url('"http://hydrarep.com/api/repo/13816/academiazenit/img/logo.png"');"></figure></a>
        <h2></h2>
        <h2></h2>

        <a onclick="nosotros()">Nosotros</a>
        <a onclick="cursos()">Cursos</a>
		<a onclick="inscripcion()">Inscribirme</a>
        <a onclick="contacto()">Contacto</a>
        <a onclick="noticias()">Noticias</a>

    </nav>


	
</header>

<main id='C2'>

</main>` ;
axload('C1',TK);
}


function inicio(){
    axpreloadmin('C2', '#/inicio');
    let TK = 
    `
    <section class="axsec"> 
    
            <article class="axw-1"></article>

            <article class="axw-8">
			<br>
 <br>
			 <nav class="axmenmin">
			
			 <center class="axtitle"><b>ACADEMIA ZENIT</b> </center>
	
			  </nav>
               
			   <center><h2  class='axsubtitleline'>Impulsando tu futuro con cursos cortos y efectivos</h2></center>
<br>
			   <section class="axslidermin">
					<article class="swiper-wrapper">
						<div class="swiper-slide"  style="background-image:url('img/ban1.jpg');"></div>
						<div class="swiper-slide"  style="background-image:url('img/ban2.jpg');"></div>
						<div class="swiper-slide"  style="background-image:url('img/ban3.jpg');"></div>
						<div class="swiper-slide"  style="background-image:url('img/ban4.jpg');"></div>
						<div class="swiper-slide"  style="background-image:url('img/ban5.png');"></div>
					</article>
						<div class="swiper-button-next"></div>
						<div class="swiper-button-prev"></div>
						<div class="swiper-pagination"></div>
					</section>	
					<br>
					<center class="axsubtitle"><i>Aprende nuevas habilidades en semanas, no en años.</i> </center>
						<br>
			<center><button  class='axbotmed'><b>CURSOS</b></button> <button  class='axbotmed'><b>INSCRIBIRME</b></button></center>
<br>
			 <p  class='axbody axw-c axw-6'>Somos un centro educativo dedicado a ofrecer cursos cortos, prácticos y actualizados para que puedas mejorar tus oportunidades laborales o emprender nuevos proyectos.
Con instructores expertos y un enfoque 100% práctico, queremos ayudarte a alcanzar tus metas en poco tiempo.</p>

					<br><br>


									<section  class='axcardmin'>
						<center><h2  class='axsubtitle'><b>CURSOS DESTACADOS</h2></b></center>
						
						<article>
							<figure  style="background-image:url('img/1.jpg');">
								<a  class='axico525'></a>
							</figure>

							<aside>
							
								<h2><b>Diseño Gráfico Básico</b></h2>
								<a  class='axico525'></a>
							</aside>
							<a>INSCRIBIRME</a>
						</article>
							<article>
							<figure  style="background-image:url('img/2.png');">
								<a  class='axico525'></a>
							</figure>

							<aside>
						
								<h2><b>Ofimática</b></h2>
								<a  class='axico525'></a>
							</aside>
							<a>INSCRIBIRME</a>
						</article>
							<article>
							<figure  style="background-image:url('img/3.jpg');">
								<a  class='axico525'></a>
							</figure>

							<aside>
							
								<h2><b>Marketing Digital</b></h2>
								<a  class='axico525'></a>
							</aside>
							<a>INSCRIBIRME</a>
						</article>
							<article>
							<figure  style="background-image:url('img/4.jpg');">
								<a  class='axico525'></a>
							</figure>

							<aside>
							
								<h2><b>Reparación de Celulares</b></h2>
								<a  class='axico525'></a>
							</aside>
							<a>INSCRIBIRME</a>
						</article>

						

						
					</section>


<br><br>

					<section  class='axsecajus axw-6 axw-c'>
	<table  class='axtblmax'>
		<thead>
			<tr>
				<th>ESTUDIANTES</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Limachi Escobar Diego Rogelio</td>

		
			</tr>
			<tr>
				<td>Perez Saico Jenny Julieta</td>
	
			
			</tr>
		</tbody>
	</table>
</section>
            </article>
		

            <article class="axw-1"></article>

     </section>

    


    `;
    axload('C2',TK);
	axslideract('axslidermin');


}

function nosotros(){
    axpreloadmin('C2', '#/nosotros');
    let TK = 
    ` <section class="axsec"> 
	<article class="axw-1"></article>

	<article class="axw-8">
	<br><br>
		<center class="axtitle"><b>ACADEMIA ZENIT</b> </center>
		<center><h2  class='axsubtitleline'>Formando profesionales prácticos, creativos y listos para el mundo real.</h2></center>
<br>
<h1  class='axsubtitleline axw-6 axw-c'> <b> Nuestra historia</b> </h1>
		 <p  class='axbody axw-c axw-6'>La Academia Zenit nació en 2016 con un objetivo claro: hacer que la educación sea accesible, rápida y efectiva para todos.
Empezamos como un pequeño centro con apenas dos aulas y hoy contamos con más de 500 estudiantes activos y 25 cursos en distintas áreas, desde tecnología hasta oficios especializados.</p>
<br>

<h1  class='axsubtitleline axw-6 axw-c'><b>Nuestra misión</b> </h1>
		 <p  class='axbody axw-c axw-6'>Impulsar el crecimiento profesional de nuestros estudiantes mediante cursos cortos, actualizados y orientados a la práctica.</p>
<br>
<h1  class='axsubtitleline axw-6 axw-c'><b>Nuestra visión</b> </h1>
		 <p  class='axbody axw-c axw-6'>Convertirnos en una referencia nacional en formación técnica rápida, reconocida por su calidad, innovación y cercanía humana.</p>
<br>
<h1  class='axsubtitleline axw-6 axw-c'><b>Nuestro equipo</b> </h1>
		 <p  class='axbody axw-c axw-6'>María López — Docente de Marketing Digital

10 años de experiencia en agencias de publicidad.

Carlos Gutiérrez — Instructor en Diseño Gráfico
Freelance y director creativo en estudios locales.

Ana Rojas — Docente de Ofimática y Herramientas de Oficina
Especialista en entornos corporativos y formación empresarial.</p>
<br>
	
	
	</article>

	<article class="axw-1"></article>





	</section>
	

	

    `;
    axload('C2',TK);
	axslideract('axsliderajus');
	axslideract('axslidepost');

    
}


function cursos(){
    axpreloadmin('C2', '#/cursos');
    let TK = 
    ` <section class="axsec"> 
	<article class="axw-1"></article>

	<article class="axw-8">
	<br><br>
		<center class="axtitle"><b>Nuestros Cursos</b> </center>
			   <center><h2  class='axsubtitleline'>Aprende nuevas habilidades en semanas, no en años.</h2></center>
<br>
<section  class='axcardmed'>
	
	<article class="axw-3">
		<figure  style="background-image:url('img/1.jpg');">
			<a  class='axico525'></a>
		</figure>

		<aside>
			<h2><b>DISEÑO GRÁFICO BÁSICO</b></h2>
			<a  class='axico525'></a>
		</aside>
		<h2>Modalidad Virtual</h2>
		<p>Aprende a crear piezas visuales llamativas usando herramientas de diseño digital desde cero. </p>
		<a><b>INSCRIBIRME</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/2.png');">
			<a  class='axico525'></a>
		</figure>

		<aside>
			<h2><b>OFIMÁTICA Y HERRAMIENTAS DE OFICINA</b></h2>
			<a  class='axico525'></a>
		</aside>
		<h2>Modalidad Virtual</h2>
		<p>Domina Word, Excel, PowerPoint y otras herramientas clave para el entorno laboral.</p>
		<a><b>INSCRIBIRME</b></a>
	</article><article class="axw-3">
		<figure  style="background-image:url('img/3.jpg');">
			<a  class='axico525'></a>
		</figure>

		<aside>
			<h2><b>MARKETING DIGITAL</b></h2>
			<a  class='axico525'></a>
		</aside>
		<h2>Modalidad Virtual</h2>
		<p>Descubre cómo promocionar marcas en redes sociales y aumentar su alcance en línea.</p>
		<a><b>INSCRIBIRME</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/4.jpg');">
			<a  class='axico525'></a>
		</figure>

		<aside>
			<h2><b>REPARACIÓN DE CELULARES</b></h2>
			<a  class='axico525'></a>
		</aside>
		<h2>Modalidad Virtual</h2>
		<p>Aprende técnicas prácticas para diagnosticar y reparar dispositivos móviles.</p>
		<a><b>INSCRIBIRME</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/5.png');">
			<a  class='axico525'></a>
		</figure>

		<aside>
			<h2><b>FOTOGRAFIA CON SMARTPHONE</b></h2>
			<a  class='axico525'></a>
		</aside>
		<h2>Modalidad Virtual</h2>
		<p>Saca fotos increíbles con tu celular y mejora tu contenido para redes sociales.</p>
		<a><b>INSCRIBIRME</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/6.png');">
			<a  class='axico525'></a>
		</figure>

		<aside>
			<h2><b>COMMUNITY MANAGER</b></h2>
			<a  class='axico525'></a>
		</aside>
		<h2>Modalidad Virtual</h2>
		<p>Gestiona redes sociales de marcas y crea estrategias efectivas para aumentar seguidores y engagement.</p>
		<a><b>INSCRIBIRME</b></a>
	</article>

	
</section>
	
	</article>

	<article class="axw-1"></article>





	</section>

	




       
 

    `;
    axload('C2',TK);

}



function inscripcion(){
    axpreloadmin('C2', '#/inscripcion');
    let TK = 
    `
	<section class="axsec"> 
		<article class="axw-1"></article>

		<article class="axw-8">
			<br><br>
				<center class="axtitle"><b>Inscribite ahora</b> </center>
				<center><h2  class='axsubtitleline'>Comenzá tu camino con Academia Zenit y aprendé nuevas habilidades en pocas semanas.</h2></center>
				 <p  class='axbody axw-c axw-6'>Completá este formulario y nuestro equipo se pondrá en contacto para confirmar tu cupo y brindarte más detalles sobre los pagos y horarios disponibles.</p>
			<br>
		
		
			<article class="axw-6 axw-c">
		<form  class='axfrmmin'>
	
		<section>
			<article>
					<label>Nombre</label>
	<input>
			</article>

	
	<article>
			<label>E-mail</label>
	<input>
			</article>
			<article>
					<label>Whatsapp</label>
	<input>
			</article>
	</section>

	<section>
			<article>
					<label>Curso de interés</label>
	<select>
		<option>Diseño Gráfico Básico</option>
		<option>Ofimática y Herramientas de Oficina</option>
		<option>Marketing Digital</option>
		<option>Reparación de Celulares</option>
		<option>Fotografía con Smartphone</option>
		<option>Community Manager</option>

	</select>
			</article>

	
	<article>
			<label>Horario preferido</label>
	<select>
		<option>Mañana</option>
		<option>Tarde</option>
		<option>Noche</option>
	

	</select>
			</article>
		
	</section>
	
	<p>Texto</p>
	<textarea></textarea>

	

<br>
	
	
	<button ><b>ENVIAR</b></button>

</form>
			
		
		
		</article>
		<section  class='axsecajus axw-6 axw-c'>
	<table  class='axtblmax'>
		<thead>
			<tr>
				<th>¿Necesitas ayuda?</th>
				<th class="axico525"></th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Contactanos por WhatsApp:</td>
				<td>74083995</td>
		
			</tr>
			<tr>
				<td>o escribinos a:</td>
				<td>info@academiazenit.com</td>
			
			</tr>
		</tbody>
	</table>
</section>
			
		</article>

		
		


		<article class="axw-1">
			
		
		
		</article>





	</section>
	



       
 

    `;
    axload('C2',TK);

}

function contacto(){
    axpreloadmin('C2', '#/contacto');
    let TK = 
    `	<section class="axsec"> 
	<article class="axw-1"></article>

	<article class="axw-8">
	<br><br>
		<center class="axtitle"><b>Contactanos</b> </center>
			   <center><h2  class='axsubtitleline'>Estamos aquí para ayudarte a resolver cualquier duda.</h2></center>
<br>
<section  class='axcardmed'>
	
	<article class="axw-3">
		<figure  style="background-image:url('img/7.png');">
			<a  class='axico203'></a>
		</figure>

		
		<a><b>Dirección física</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/8.jpg');">
			<a  class='axico203'></a>
		</figure>

		
		<a><b>WhatsApp</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/9.jpg');">
			<a  class='axico203'></a>
		</figure>

		
		<a><b>Correo electrónico</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/10.jpeg');">
			<a  class='axico203'></a>
		</figure>

		
		<a><b>Facebook</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/11.png');">
			<a  class='axico203'></a>
		</figure>

		
		<a><b>Instagram</b></a>
	</article>
	<article class="axw-3">
		<figure  style="background-image:url('img/12.jpg');">
			<a  class='axico203'></a>
		</figure>

		
		<a><b>TikTok</b></a>
	</article>
	
	

	
</section>
<br>
<center><h2  class='axsubtitleline'>Formulario de contacto rápido</h2></center>
<article class="axw-6 axw-c">
		<form  class='axfrmmin'>
	
		<section>
			<article>
					<label>Nombre</label>
	<input>
			</article>

	
	<article>
			<label>E-mail</label>
	<input>
			</article>
			<article>
					<label>Whatsapp</label>
	<input>
			</article>
	</section>


	
	<p>Asunto</p>
	<textarea></textarea>

	

<br>
	
	
	<button ><b>ENVIAR</b></button>

</form>
	
	</article>

	<article class="axw-1"></article>





	</section>

    

	
   

    `;
    axload('C2',TK);
	axslideract('axsliderajus');
	axslideract('axslidepost');

    
}

function noticias(){
    axpreloadmin('C2', '#/noticias');
    let TK = 
	`
	<section class="axsec"> 


		<article class="axw-1"></article>

		<article class="axw-8">

		<br><br>
		<center class="axtitle"><b>Novedades y Noticias de Academia Zenit</b> </center>
			   <center><h2  class='axsubtitleline'>Mantente informado sobre nuestros cursos, talleres y consejos para tu desarrollo profesional.</h2></center>
<br>
<section class="axslidermin">
	<article class="swiper-wrapper">

		<div class="swiper-slide"  style="background-image:url('img/ban1.jpg');"><nav  class="axmenmin">
	<center><b>Nuevo curso de Marketing Digital con certificado internacional</b></center>
	<article>
		<h2>¡Lanzamos nuestro curso más esperado! Aprendé estrategias de marketing digital y obtené un certificado reconocido.</h2>
	</article><nav></div>
	
	<div class="swiper-slide"  style="background-image:url('img/ban2.jpg');"><nav   class="axmenmin">
	<center><b>Taller de Fotografía con Smartphone disponible este mes</b></center>
	<article>
		<h2>Descubrí cómo sacar fotos profesionales usando solo tu celular y mejora tu portafolio creativo.</h2>
	</article><nav></div>

	<div class="swiper-slide"  style="background-image:url('img/ban3.jpg');"><nav   class="axmenmin">
	<center><b>Becas especiales para nuestros cursos de Tecnología</b></center>
	<article>
		<h2>ej¡No dejes pasar esta oportunidad! Aplica a nuestras becas y comenzá tu aprendizaje sin preocuparte por el pago.emplo</h2>
	</article><nav></div>

	<div class="swiper-slide"  style="background-image:url('img/ban4.jpg');"><nav   class="axmenmin">
	<center><b>Exalumnos de Diseño Gráfico presentan sus proyectos finales</b></center>
	<article>
		<h2>Compartimos los mejores trabajos de nuestros estudiantes: creatividad e innovación al máximo.</h2>
	</article><nav></div>

	<div class="swiper-slide"  style="background-image:url('img/5.png');"><nav   class="axmenmin">
	<center><b>Tips para organizar tu tiempo y aprovechar al máximo los cursos cortos</b></center>
	<article>
		<h2>Consejos prácticos para estudiar de manera efectiva y combinarlo con tu trabajo o proyectos personales.</h2>
	</article><nav></div>

	
	</article>
	<div class="swiper-button-next"></div>
	<div class="swiper-button-prev"></div>
	<div class="swiper-pagination"></div>
	
</section>


			
		</article>

		
		


		<article class="axw-1">
			
		
		
		</article>





	</section>
	





   

    `;
    axload('C2',TK);
	axslideract('axslidermin');
	axslideract('axslidepost');

    
}

function nopage(){
    let TK = 
    `
    <center class="axtitle"> <b>PAGINA WEB NO ENCONTRADA </b></center>

    `;
    axload('C2',TK);

}