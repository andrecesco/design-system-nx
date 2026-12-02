const samples = [
  {
    date: '2026-11-27',
    kind: 'contas',
    origin: 'Operacional BRL',
    target: 'Custódia BRL',
    amount: 48750,
    currency: 'BRL',
    state: 'success'
  },
  {
    date: '2026-11-26',
    kind: 'cambio',
    origin: 'Tesouraria USD',
    target: 'Operacional BRL',
    amount: 12400,
    currency: 'USD',
    state: 'warning'
  },
  {
    date: '2026-11-25',
    kind: 'contas',
    origin: 'Custódia BRL',
    target: 'Reserva BRL',
    amount: 95000,
    currency: 'BRL',
    state: 'info'
  },
  {
    date: '2026-11-24',
    kind: 'contas',
    origin: 'Operacional BRL',
    target: 'Reserva BRL',
    amount: 8250,
    currency: 'BRL',
    state: 'danger'
  },
  {
    date: '2026-11-23',
    kind: 'cambio',
    origin: 'Tesouraria EUR',
    target: 'Operacional BRL',
    amount: 6840,
    currency: 'EUR',
    state: 'neutral'
  }
]

const originsByKind = {
  contas: ['Operacional BRL', 'Tesouraria BRL', 'Custódia BRL'],
  cambio: ['Tesouraria USD', 'Tesouraria EUR']
}
const currencyNames = { BRL: 'reais', USD: 'dólares americanos', EUR: 'euros' }
const numberFormat = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const currencyFormat = (currency) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency })
const formatDate = (date) => date.split('-').reverse().join('/')
const optionLabels = (select) => Object.fromEntries([...select.options].map((option) => [option.value, option.text]))

function mountModel(model) {
  const environment = model.dataset.model
  const content = document.querySelector('#transfer-model').content.cloneNode(true)
  for (const element of content.querySelectorAll('[id]')) {
    element.id = environment + '-' + element.id
  }
  for (const attribute of ['aria-controls', 'aria-labelledby', 'aria-describedby']) {
    for (const element of content.querySelectorAll('[' + attribute + ']')) {
      const reference = element.getAttribute(attribute)
      element.setAttribute(attribute, environment + '-' + reference)
    }
  }
  model.querySelector('.product-demo').append(content)
  const byId = (id) => model.querySelector('#' + environment + '-' + id)
  byId('environment-name').textContent = environment.toUpperCase()

  const shell = model.querySelector('.product-shell')
  const menuToggle = shell.querySelector('.menu-toggle')
  menuToggle.addEventListener('click', () => {
    const expanded = shell.classList.toggle('nav-open')
    menuToggle.setAttribute('aria-expanded', String(expanded))
  })
  shell.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && shell.classList.contains('nav-open')) menuToggle.click()
  })

  const filterForm = byId('filter-form')
  const filterType = byId('filter-type')
  const filterStatus = byId('filter-status')
  const filterSearch = byId('filter-search')
  const filterAccount = byId('filter-account')
  const filterTypes = byId('filter-types')
  const typeLabels = optionLabels(filterType)
  const statusLabels = optionLabels(filterStatus)
  const tableBody = byId('transfer-rows')
  const resultCount = byId('result-count')
  const resultRange = byId('result-range')
  const emptyResults = byId('empty-results')
  const appliedFilters = byId('applied-filters')
  const appliedFiltersText = byId('applied-filters-text')
  const filterDetailToggle = byId('filter-detail-toggle')
  const filterDetail = byId('filter-detail')
  const filterToggle = byId('filter-toggle')
  const pageSizeSelect = byId('page-size')
  const pageNumbers = byId('page-numbers')
  const previousPage = byId('previous-page')
  const nextPage = byId('next-page')
  const sortButtons = [...shell.querySelectorAll('.sort-button:not(:disabled)')]
  const mobileSort = byId('mobile-sort')
  let appliedType = ''
  let appliedStatus = ''
  let currentPage = 1
  let pageSize = 10
  let sortKey = 'date'
  let sortDirection = 'desc'

  filterDetailToggle.addEventListener('click', () => {
    const expanded = filterDetailToggle.textContent.startsWith('Expandir')
    filterDetail.hidden = !expanded
    filterDetailToggle.textContent = expanded ? 'Retrair detalhamento' : 'Expandir Detalhamento'
    filterDetail.textContent = expanded ? 'Valores avançados disponíveis: datas, valores, conta e situação.' : ''
  })

  filterToggle.addEventListener('click', () => {
    const expanded = filterToggle.getAttribute('aria-expanded') !== 'true'
    filterToggle.setAttribute('aria-expanded', String(expanded))
    filterForm.hidden = !expanded
  })

  function renderTable() {
    const ascending = sortDirection === 'asc'
    const rows = [...tableBody.rows]
    rows.sort((left, right) => {
      const leftValue =
        sortKey === 'amount'
          ? Number(left.dataset.amount)
          : sortKey === 'account'
            ? left.dataset.origin + left.dataset.target
            : left.dataset[sortKey]
      const rightValue =
        sortKey === 'amount'
          ? Number(right.dataset.amount)
          : sortKey === 'account'
            ? right.dataset.origin + right.dataset.target
            : right.dataset[sortKey]
      return String(leftValue).localeCompare(String(rightValue), 'pt-BR', { numeric: true }) * (ascending ? 1 : -1)
    })
    tableBody.append(...rows)

    const selectedTypes = [...filterTypes.selectedOptions].map((option) => option.value)
    const filtered = rows.filter(
      (row) =>
        (!appliedType || row.dataset.kind === appliedType) &&
        (!appliedStatus || row.dataset.state === appliedStatus) &&
        (!selectedTypes.length || selectedTypes.includes(row.dataset.kind)) &&
        (!filterSearch.value ||
          (row.textContent + row.dataset.origin + row.dataset.target)
            .toLowerCase()
            .includes(filterSearch.value.toLowerCase())) &&
        (!filterAccount.value ||
          (row.dataset.origin + row.dataset.target).toLowerCase().includes(filterAccount.value.toLowerCase()))
    )
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
    currentPage = Math.min(currentPage, totalPages)
    const pageRows = new Set(filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize))
    rows.forEach((row) => {
      row.hidden = !pageRows.has(row)
    })
    const count = filtered.length
    resultCount.textContent = count === 1 ? '1 resultado' : count + ' resultados'
    const first = count ? (currentPage - 1) * pageSize + 1 : 0
    const last = Math.min(currentPage * pageSize, count)
    resultRange.textContent = 'Exibindo ' + first + ' até ' + last + ' de ' + count + ' registros'
    emptyResults.hidden = count > 0
    const criteria = [appliedType && typeLabels[appliedType], appliedStatus && statusLabels[appliedStatus]].filter(
      Boolean
    )
    appliedFilters.hidden = criteria.length === 0
    appliedFiltersText.textContent = 'Filtros aplicados · ' + criteria.join(' · ')
    pageNumbers.replaceChildren(
      ...Array.from({ length: totalPages }, (_, index) => index + 1)
        .slice(0, 5)
        .map((page) => {
          const button = document.createElement('button')
          button.type = 'button'
          button.className = 'pagination-page'
          button.textContent = page
          button.setAttribute('aria-current', page === currentPage ? 'page' : 'false')
          button.addEventListener('click', () => {
            currentPage = page
            renderTable()
          })
          return button
        })
    )
    previousPage.disabled = currentPage === 1
    nextPage.disabled = currentPage === totalPages
  }

  function setRow(row, transfer) {
    Object.assign(row.dataset, transfer)
    row.querySelector('.row-date').textContent = formatDate(transfer.date)
    row.querySelector('.row-type').textContent = typeLabels[transfer.kind]
    row.querySelector('.row-account').textContent = transfer.origin + ' → ' + transfer.target
    row.querySelector('.row-amount').textContent = currencyFormat(transfer.currency).format(transfer.amount)
    const state = row.querySelector('.state-text')
    state.className = 'state-text ' + transfer.state
    state.textContent = statusLabels[transfer.state]
    const description =
      ' transferência de ' + formatDate(transfer.date) + ' de ' + transfer.origin + ' para ' + transfer.target
    row.querySelector('[data-action="edit"]').setAttribute('aria-label', 'Editar' + description)
    row.querySelector('[data-action="delete"]').setAttribute('aria-label', 'Excluir' + description)
  }

  function insertRow(transfer) {
    const row = document.querySelector('#transfer-row').content.firstElementChild.cloneNode(true)
    setRow(row, transfer)
    tableBody.append(row)
  }

  filterForm.addEventListener('submit', (event) => {
    event.preventDefault()
    appliedType = filterType.value
    appliedStatus = filterStatus.value
    currentPage = 1
    renderTable()
  })
  filterForm.addEventListener('reset', () => {
    appliedType = ''
    appliedStatus = ''
    filterSearch.value = ''
    filterAccount.value = ''
    filterTypes.selectedIndex = -1
    currentPage = 1
    renderTable()
  })

  function changeSort(button) {
    sortKey = button.dataset.sort
    sortDirection = sortKey === sortKey && sortDirection === 'asc' ? 'desc' : 'asc'
    sortButtons.forEach((item) =>
      item
        .closest('th')
        .setAttribute('aria-sort', item === button ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none')
    )
    const sortLabel = sortDirection === 'asc' ? 'Crescente' : 'Decrescente'
    mobileSort.querySelector('span').textContent = sortLabel
    mobileSort.setAttribute('aria-label', 'Ordenar por data. ' + sortLabel)
    mobileSort.classList.toggle('ascending', ascending)
    renderTable()
  }
  sortButtons.forEach((button) => button.addEventListener('click', () => changeSort(button)))
  mobileSort.addEventListener('click', () => changeSort(sortButtons[0]))
  pageSizeSelect.addEventListener('change', () => {
    pageSize = Number(pageSizeSelect.value)
    currentPage = 1
    renderTable()
  })
  previousPage.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage -= 1
      renderTable()
    }
  })
  nextPage.addEventListener('click', () => {
    currentPage += 1
    renderTable()
  })

  const newTransfer = byId('new-transfer')
  const feedback = byId('save-feedback')
  const showToast = (type, message) => {
    const toast = document.createElement('div')
    toast.className = 'toast-card ' + type
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status')
    toast.innerHTML =
      '<strong>' +
      ({ success: 'Sucesso', error: 'Erro', warning: 'Warning' }[type] || 'Informação') +
      '</strong><span>' +
      message +
      '</span><button type="button" class="toast-close" aria-label="Fechar mensagem">×</button>'
    feedback.append(toast)
    const close = () => toast.remove()
    toast.querySelector('.toast-close').addEventListener('click', close)
    window.setTimeout(close, 7000)
  }
  const dialog = byId('transfer-dialog')
  const form = byId('transfer-form')
  const dialogTitle = byId('dialog-title')
  const dialogBody = dialog.querySelector('.dialog-body')
  const stepCaption = byId('step-caption')
  const previousStep = byId('previous-step')
  const nextStep = byId('next-step')
  const fieldsets = [...dialog.querySelectorAll('fieldset')]
  const indicators = [...dialog.querySelectorAll('.stepper li')]
  const transferKind = byId('transfer-kind')
  const originAccount = byId('origin-account')
  const targetAccount = byId('target-account')
  const transferDate = byId('transfer-date')
  const amountInput = byId('transfer-amount')
  const amountLabel = byId('amount-label')
  const amountSymbol = byId('amount-symbol')
  const impactMovement = byId('impact-movement')
  const impactAmount = byId('impact-amount')
  const observations = form.querySelector('textarea')
  let activeStep = 0
  let editingRow = null
  let triggeringButton = null

  const currentCurrency = () => originAccount.value.slice(-3)
  const amountValue = () => Number(amountInput.value.replaceAll('.', '').replace(',', '.'))

  function updateCurrency() {
    const currency = currentCurrency()
    amountLabel.textContent = 'Valor de saída em ' + currencyNames[currency]
    amountSymbol.textContent = currencyFormat(currency)
      .formatToParts(0)
      .find((part) => part.type === 'currency').value
  }

  function setOrigins(preferred) {
    originAccount.replaceChildren(...originsByKind[transferKind.value].map((account) => new Option(account)))
    if (preferred) originAccount.value = preferred
    updateCurrency()
  }

  function showStep(index) {
    activeStep = index
    fieldsets.forEach((fieldset, position) => {
      fieldset.disabled = position !== index
      fieldset.hidden = position !== index
      indicators[position].removeAttribute('aria-current')
    })
    indicators[index].setAttribute('aria-current', 'step')
    const label = fieldsets[index].querySelector('legend').textContent
    stepCaption.textContent = 'Etapa ' + (index + 1) + ' de ' + fieldsets.length + ' · ' + label
    previousStep.hidden = index === 0

    const lastStep = index === fieldsets.length - 1
    nextStep.textContent = lastStep ? 'Salvar e fechar' : 'Continuar'
    if (lastStep) {
      impactMovement.textContent = originAccount.value + ' → ' + targetAccount.value
      impactAmount.textContent = currencyFormat(currentCurrency()).format(amountValue())
    }

    dialogBody.scrollTop = 0
    if (dialog.open) {
      const control = fieldsets[index].querySelector('input, select, textarea') || nextStep
      control.focus({ preventScroll: true })
    }
  }

  function openTransfer(trigger = newTransfer, row = null) {
    triggeringButton = trigger
    editingRow = row
    feedback.replaceChildren()
    form.reset()
    dialogTitle.textContent = row ? 'Editar transferência' : 'Nova transferência'
    if (row) {
      transferKind.value = row.dataset.kind
      targetAccount.value = row.dataset.target
      transferDate.value = row.dataset.date
      amountInput.value = numberFormat.format(Number(row.dataset.amount))
      observations.value = row.dataset.observations || ''
    }
    setOrigins(row?.dataset.origin)
    showStep(0)
    dialog.showModal()
  }

  newTransfer.addEventListener('click', () => openTransfer())
  transferKind.addEventListener('change', () => setOrigins())
  originAccount.addEventListener('change', updateCurrency)
  previousStep.addEventListener('click', () => showStep(activeStep - 1))
  dialog.addEventListener('close', () => {
    const target = triggeringButton.closest('tr[hidden]') ? newTransfer : triggeringButton
    target.focus({ preventScroll: true })
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (activeStep < fieldsets.length - 1) {
      showStep(activeStep + 1)
      return
    }

    const transfer = {
      date: transferDate.value,
      kind: transferKind.value,
      origin: originAccount.value,
      target: targetAccount.value,
      amount: amountValue(),
      currency: currentCurrency(),
      state: editingRow?.dataset.state || 'info',
      observations: observations.value
    }
    if (editingRow) setRow(editingRow, transfer)
    else insertRow(transfer)
    renderTable()
    dialog.close()
    showToast(
      'success',
      editingRow ? 'Concluído. Transferência atualizada no modelo.' : 'Concluído. Transferência adicionada ao modelo.'
    )
  })

  const deleteDialog = byId('delete-dialog')
  const deleteSummary = byId('delete-summary')
  let rowToDelete
  let deleteTrigger

  tableBody.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]')
    if (!button) return
    const row = button.closest('tr')
    if (button.dataset.action === 'edit') {
      openTransfer(button, row)
      return
    }

    rowToDelete = row
    deleteTrigger = button
    deleteSummary.textContent =
      'A transferência de ' +
      formatDate(row.dataset.date) +
      ', no valor de ' +
      currencyFormat(row.dataset.currency).format(row.dataset.amount) +
      ', será removida desta lista de exemplo.'
    deleteDialog.returnValue = ''
    deleteDialog.showModal()
  })

  deleteDialog.addEventListener('close', () => {
    if (deleteDialog.returnValue === 'delete') {
      rowToDelete.remove()
      renderTable()
      showToast('success', 'Concluído. Transferência removida do modelo.')
      const nextAction = tableBody.querySelector('tr:not([hidden]) [data-action="edit"]') || newTransfer
      nextAction.focus({ preventScroll: true })
      return
    }
    deleteTrigger.focus({ preventScroll: true })
  })

  for (const button of model.querySelectorAll('[data-close]')) {
    button.addEventListener('click', () => button.closest('dialog').close())
  }

  samples.forEach(insertRow)
  renderTable()
  return { environment, model, openTransfer }
}

const hmlModel = document.querySelector('[data-model="hml"]')
if (hmlModel) {
  const prdModel = hmlModel.cloneNode(true)
  prdModel.id = 'modelo-prd'
  prdModel.dataset.model = 'prd'
  prdModel.dataset.environment = 'prd'
  prdModel.setAttribute('aria-labelledby', 'titulo-prd')
  prdModel.querySelector('.environment-label').textContent = 'PRD'
  prdModel.querySelector('h3').id = 'titulo-prd'
  prdModel.querySelector('h3').textContent = 'Transferências · Produção'
  prdModel.querySelector('.exports span').textContent = 'Modelo interativo PRD'
  prdModel.querySelectorAll('.exports a').forEach((link) => link.remove())
  hmlModel.parentElement.append(prdModel)
}
const models = [...document.querySelectorAll('[data-model]')].map(mountModel)
const query = new URLSearchParams(window.location.search)
const capture = query.get('captura')
const selected = models.find((entry) => entry.environment === query.get('ambiente'))
if (selected && ['lista', 'modal', 'mobile'].includes(capture)) {
  document.documentElement.classList.add('capture')
  document.documentElement.dataset.environment = selected.environment
  for (const entry of models) entry.model.hidden = entry !== selected
  if (capture === 'modal') selected.openTransfer()
}
