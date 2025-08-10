  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

        function show() {
            document.getElementById("list").innerHTML = "";
            tasks.forEach((t, i) => {
                document.getElementById("list").innerHTML +=
                    `<li>${t} <button onclick="del(${i})">❌</button></li>`;
            });
        }

        function add() {
            let t = document.getElementById("task").value;
            if (t === "") return;
            tasks.push(t);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            document.getElementById("task").value = "";
            show();
        }

        function del(i) {
            tasks.splice(i, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            show();
        }

        show();