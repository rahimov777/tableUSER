class users {
    constructor(url) {
        this.API = url;
        this.tbody = document.querySelector('.tbody');
        this.drawer = document.querySelector('.studentDrawer');
        this.closeBtn = document.querySelector('.closeDrawer');
        this.closeBtn.onclick = () => this.drawer.close();

        this.inpSearch = document.querySelector(".inForSearch");
        this.inpSearch.oninput = () => this.search();

        this.selectStatus = document.querySelector(".selectStatus");
        this.selectStatus.onchange = () => this.selectByStatus();

        this.ID = null;
        this.idx = null;

        this.dialogAdd = document.querySelector(".dialogForAdd");
        this.formAdd = document.querySelector(".formAdd");
        this.cancelAdd = document.querySelector(".CancelbtnAdd");

        this.dialogForEdit = document.querySelector(".dialogForEdit");
        this.formEdit = document.querySelector(".formEdit");
        this.cancelEdit = document.querySelector(".CancelbtnEdit");

        document.querySelector(".btnAdd").onclick = () => this.dialogAdd.showModal();
        this.cancelAdd.onclick = () => this.dialogAdd.close();
        this.cancelEdit.onclick = () => this.dialogForEdit.close();

        this.formAdd.onsubmit = (e) => {
            e.preventDefault();
            let newUser = {
                fullName: this.formAdd.name.value,
                phone: this.formAdd.phone.value,
                age: this.formAdd.age.value,
                account: this.formAdd.account.value,
                status: this.formAdd.status.value == "active"
            };
            this.add(newUser);
            this.formAdd.reset();
            this.dialogAdd.close();
        };

        this.formEdit.onsubmit = async (e) => {
            e.preventDefault();

            let newUser = {
                fullName: this.formEdit.name.value,
                phone: this.formEdit.phone.value,
                age: this.formEdit.age.value,
                account: this.formEdit.account.value,
                status: this.formEdit.status.value == "active"
            };
            this.edit(this.idx, newUser);
            this.dialogForEdit.close();
            this.drawer.close()
        };

        this.get();
    }

    async get() {
        let res = await fetch(this.API);
        let data = await res.json();
        this.getData(data);
    }

    async selectByStatus() {
        let status = this.selectStatus.value;
        let res = await fetch(this.API);
        let data = await res.json();

        if (status === "active") {
            data = data.filter(user => user.status === true);
        } else if (status === "inactive") {
            data = data.filter(user => user.status === false);
        }

        this.getData(data);
    }

    async search() {
        let name = this.inpSearch.value.trim();
        let url = this.API;

        if (name) {
            url += `?fullName=${name}`;
        }

        let res = await fetch(url);
        let data = await res.json();
        this.getData(data);
    }

    async add(newUser) {
        await fetch(this.API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        });
        this.get();
    }

    checkStatus(status) {
        return status ? `<p class="active">Active</p>` : `<p class="inactive">Inactive</p>`;
    }

    async edit(id, newUser) {
        await fetch(`${this.API}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        });
        this.get();
    }

    async deleteUser(id) {
        await fetch(`${this.API}/${id}`, {
            method: "DELETE"
        });
        this.drawer.close();
        this.get();
    }

    getData(data) {
        this.tbody.innerHTML = "";
        data.forEach((el, i) => {
            let tr = document.createElement('tr');

            let fullname = document.createElement('td');
            fullname.innerHTML = `${i + 1}. ${el.fullName}`;

            let age = document.createElement('td');
            age.innerHTML = el.age;

            let phone = document.createElement('td');
            phone.innerHTML = el.phone;

            let account = document.createElement('td');
            account.innerHTML = el.account;

            let status = document.createElement('td');
            status.innerHTML = this.checkStatus(el.status);

            tr.onclick = () => {
                this.showDrawer(el);
            };

            tr.append(fullname, age, phone, account, status);
            this.tbody.append(tr);
        });
    }

    showDrawer(el) {
        this.ID = el.id;
        this.idx = el.id;
        this.drawer.showModal();
        this.drawer.classList.add('open');

        document.querySelector('.btnEdit').onclick = () => {
            this.dialogForEdit.showModal();
            this.formEdit.name.value = el.fullName;
            this.formEdit.phone.value = el.phone;
            this.formEdit.age.value = el.age;
            this.formEdit.account.value = el.account;
            this.formEdit.status.value = el.status ? "active" : "inactive";
        };

        document.querySelector('.btnDel').onclick = () => {
            this.deleteUser(this.ID);
        };

        document.querySelector('.studentName').innerHTML = el.fullName;
        document.querySelector('.studentStatus').innerHTML = `Status: ${el.status ? "Active" : "Inactive"}`;
        document.querySelector('.registered').innerHTML = el.registered || '—';
        document.querySelector('.birthDate').innerHTML = el.birthDate || '—';
        document.querySelector('.gender').innerHTML = el.gender || '—';
        document.querySelector('.address').innerHTML = el.address || '—';
        document.querySelector('.studentPhone').innerHTML = el.phone || '—';
        document.querySelector('.parentPhone').innerHTML = el.parentPhone || '—';
        document.querySelector('.avatarImg').src = el.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png";
    }
}

new users("https://688b06d32a52cabb9f4fb7e2.mockapi.io/data");
