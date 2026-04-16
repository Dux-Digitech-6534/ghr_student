frappe.ui.form.on('GHR Student Details', {
    onload: function(frm) {
        set_student_filter(frm);
    },
    company: function(frm) {
        set_student_filter(frm);
    }
});

function set_student_filter(frm) {
    frm.fields_dict['table_eyvd'].grid.get_field('student_name').get_query = function(doc, cdt, cdn) {
        return {
            filters: {
                company: frm.doc.company
            }
        };
    };
}
