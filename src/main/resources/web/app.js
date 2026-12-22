const form = document.querySelector('#ticket-form');
const list = document.querySelector('#tickets');
const search = document.querySelector('#search');
const filter = document.querySelector('#filter');
const message = document.querySelector('#message');
const themeToggle = document.querySelector('#theme-toggle');
const themeLabel = document.querySelector('#theme-label');
const themeStorageKey = 'it-helpdesk-theme';
const ticketStatusClasses = new Map([
    ['Abierta', 'ticket--open'],
    ['En curso', 'ticket--in-progress'],
    ['Resuelta', 'ticket--resolved']
]);
let tickets = [];
function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    themeLabel.textContent = isDark ? 'Modo oscuro activo' : 'Modo claro activo';
    themeToggle.textContent = isDark ? 'Activar modo claro' : 'Activar modo oscuro';
    themeToggle.setAttribute('aria-pressed', String(isDark));
}
function savedTheme() {
    try {
        return localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light';
    } catch (error) {
        message.textContent = 'No se pudo cargar la preferencia de apariencia guardada.';
        return 'light';
    }
}
applyTheme(savedTheme());
themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try {
        localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
        message.textContent = 'No se pudo guardar la preferencia de apariencia.';
    }
});
async function request(path = '', method = 'GET', data) {
    const options = {method};
    if (data) options.body = new URLSearchParams(data);
    const response = await fetch('/api/tickets' + path, options);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Error del servidor');
    return result;
}
function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
}
function field(labelText, control) {
    const label = element('label', labelText);
    label.append(control);
    return label;
}
function render() {
    const stats = document.querySelector('#stats');
    stats.replaceChildren();
    for (const status of ['Abierta', 'En curso', 'Resuelta']) {
        const card = element('div', '', 'stat');
        card.append(element('strong', tickets.filter(t => t.status === status).length), element('span', status));
        stats.append(card);
    }
    list.replaceChildren();
    const query = search.value.toLowerCase();
    const visible = tickets.filter(t => (!filter.value || t.status === filter.value) && (t.title + ' ' + t.description).toLowerCase().includes(query));
    if (!tickets.length) {
        list.append(element('p', 'Aún no hay incidencias registradas. Registra una para empezar.', 'empty-state'));
    } else if (!visible.length) {
        const emptyState = element('div', '', 'empty-state');
        emptyState.append(element('p', 'No hay incidencias que coincidan con la búsqueda o el filtro.'));
        const clearButton = element('button', 'Limpiar búsqueda y filtros');
        clearButton.type = 'button';
        clearButton.onclick = () => {
            search.value = '';
            filter.value = '';
            render();
            search.focus();
        };
        emptyState.append(clearButton);
        list.append(emptyState);
    }
    for (const t of visible) {
        const card = element('article', '', 'ticket');
        const statusClass = ticketStatusClasses.get(t.status);
        if (statusClass) card.classList.add(statusClass);
        card.append(element('h3', t.title), element('span', 'Prioridad: ' + t.priority, 'priority'), element('p', t.description));
        const actions = element('div', '', 'actions');
        const select = document.createElement('select');
        select.setAttribute('aria-label', 'Estado de ' + t.title);
        for (const status of ['Abierta', 'En curso', 'Resuelta']) select.add(new Option(status, status));
        select.value = t.status;
        select.onchange = () => perform(async () => { await request('/' + t.id, 'PATCH', {status: select.value}); });
        const edit = element('button', 'Editar');
        edit.type = 'button';
        const editForm = document.createElement('form');
        editForm.className = 'ticket-edit';
        editForm.hidden = true;
        editForm.setAttribute('aria-label', 'Editar incidencia: ' + t.title);
        const title = document.createElement('input');
        title.name = 'title';
        title.required = true;
        title.maxLength = 100;
        title.value = t.title;
        const description = document.createElement('textarea');
        description.name = 'description';
        description.required = true;
        description.maxLength = 1000;
        description.rows = 4;
        description.value = t.description;
        const priority = document.createElement('select');
        priority.name = 'priority';
        for (const value of ['Baja', 'Media', 'Alta']) priority.add(new Option(value, value));
        priority.value = t.priority;
        editForm.append(field('Título', title), field('Descripción', description), field('Prioridad', priority));
        const editActions = element('div', '', 'edit-actions');
        const save = element('button', 'Guardar cambios');
        save.type = 'submit';
        const cancel = element('button', 'Cancelar', 'cancel');
        cancel.type = 'button';
        editActions.append(save, cancel);
        editForm.append(editActions);
        edit.onclick = () => { editForm.hidden = false; title.focus(); };
        cancel.onclick = () => { editForm.hidden = true; edit.focus(); };
        editForm.addEventListener('submit', async event => {
            event.preventDefault();
            save.disabled = true;
            await perform(() => request('/' + t.id, 'PATCH', new FormData(editForm)));
            save.disabled = false;
        });
        const del = element('button', 'Eliminar', 'delete');
        del.type = 'button';
        del.onclick = () => { if (confirm('¿Eliminar esta incidencia?')) perform(() => request('/' + t.id, 'DELETE')); };
        actions.append(select, edit, del); card.append(actions, editForm); list.append(card);
    }
}
async function refresh() { tickets = await request(); render(); }
async function perform(action, successMessage = 'Cambios guardados.') {
    try { await action(); await refresh(); message.textContent = successMessage; }
    catch (error) { message.textContent = error.message; render(); }
}
form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button'); button.disabled = true;
    await perform(async () => { await request('', 'POST', new FormData(form)); form.reset(); }, 'Incidencia registrada.');
    button.disabled = false;
});
search.addEventListener('input', render); filter.addEventListener('change', render);
refresh().catch(error => { message.textContent = error.message; });
