const $ = (id) => document.getElementById(id);

window.addEventListener("load", () => {
    const empForm = $("empForm");
    empForm.addEventListener("submit", (x) => {
        x.preventDefault();

        const employeeId = $("id").value;
        const employeeName = $("name").value;
        const employeeExt = $("ext").value
        const employeeEmail = $("email").value;
        const employeeDepartment = $("department").value;

        console.log(`ID: ${employeeId}\nName: ${employeeName}\nExtension: ${employeeExt}\nEmail: ${employeeEmail}\nDepartment: ${employeeDepartment}`);
    });
});
