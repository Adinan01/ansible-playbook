    - name: Deploy custom index.html template
      template:
        src: templates/index.html.j2
        dest: "{{ '/usr/share/nginx/html/index.html' if ansible_facts['os_family'] == 'RedHat' else '/var/www/html/index.html' }}"
        owner: root
        group: root
        mode: '0644'
      notify: Restart nginx

