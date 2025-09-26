document.querySelectorAll('.faq-q').forEach(function(q){
      q.addEventListener('click', function(){
        var a = this.nextElementSibling;
        if(!a) return;
        var isVisible = a.style.display === 'block';
        a.style.display = isVisible ? 'none' : 'block';
      });
    });

    // Contact form: mailto fallback by default. You can replace with API endpoint.
    document.getElementById('contactForm').addEventListener('submit', function(e){
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var email = document.getElementById('email').value.trim();
      var course = document.getElementById('course').value;
      var message = document.getElementById('message').value.trim();

      if(!name || !phone){
        document.getElementById('formStatus').textContent = 'Iltimos ism va telefonni kiriting.';
        return;
      }

      // Replace endpoint with your server URL if you have one
      var endpoint = '';
      if(endpoint){
        var fd = new FormData();
        fd.append('name', name);
        fd.append('phone', phone);
        fd.append('email', email);
        fd.append('course', course);
        fd.append('message', message);
        fetch(endpoint, {method:'POST', body: fd}).then(function(res){
          if(res.ok) document.getElementById('formStatus').textContent = 'Xabaringiz qabul qilindi, tez orada bog\'lanamiz.';
          else document.getElementById('formStatus').textContent = 'Xatolik yuz berdi, iltimos keyinroq urinib ko\'ring.';
        }).catch(function(){
          document.getElementById('formStatus').textContent = 'Internet bilan bog\'liq muammo.';
        });
        return;
      }
      
      var subject = encodeURIComponent('Ro\'yxatdan olish: ' + name);
      var body = encodeURIComponent('Ism: ' + name + '\nTelefon: ' + phone + '\nEmail: ' + email + '\nKurs: ' + course + '\n\n' + message);
      window.location.href = 'mailto:hello@itclub.example?subject=' + subject + '&body=' + body;
      document.getElementById('formStatus').textContent = 'Mail mijozingiz ochildi — yuborganingizga ishonch hosil qiling.';
    });