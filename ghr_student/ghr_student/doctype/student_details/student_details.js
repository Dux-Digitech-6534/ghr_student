frappe.ui.form.on('Student Details', {
    first_name: function(frm) {
        set_full_name(frm);
    },
    middle_name: function(frm) {
        set_full_name(frm);
    },
    last_name: function(frm) {
        set_full_name(frm);
    }
});

function set_full_name(frm) {
    let full_name = "";

    if (frm.doc.first_name) {
        full_name += frm.doc.first_name;
    }

    if (frm.doc.middle_name) {
        full_name += " " + frm.doc.middle_name;
    }

    if (frm.doc.last_name) {
        full_name += " " + frm.doc.last_name;
    }

    frm.set_value('full_name', full_name.trim());
}
