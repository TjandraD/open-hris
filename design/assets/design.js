// Behaviour for the static screens. Plain JavaScript, no dependencies.
// Every page also reads correctly without this file.

// ---------- Dates ----------

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"]
const HOLIDAYS = { "2027-08-17": "Independence Day" }
const TODAY = "2027-07-29"

const parseDate = (iso) => new Date(`${iso}T00:00:00Z`)
const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`
const signed = (days) => (days < 0 ? `−${-days}` : `+${days}`)
const number = (value) => (value < 0 ? `−${-value}` : `${value}`)

function formatDay(date, { long = true, month = true } = {}) {
  const name = MONTHS[date.getUTCMonth()]
  const day = `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()}`
  return month ? `${day} ${long ? name : name.slice(0, 3)}` : day
}

function formatRange(start, end, long = true) {
  const [from, to] = [parseDate(start), parseDate(end)]
  if (start === end) return formatDay(from, { long })
  const sameMonth = from.getUTCMonth() === to.getUTCMonth()
  return `${formatDay(from, { long, month: !sameMonth })} – ${formatDay(to, { long })}`
}

// A date written out, as in "Monday 6 September 2027".
const fullDay = (date) =>
  `${date.toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" })} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`

// One entry per calendar day. A counted day carries its place in the count.
function daysBetween(start, end) {
  const days = []
  let count = 0
  for (const date = parseDate(start); date <= parseDate(end); date.setUTCDate(date.getUTCDate() + 1)) {
    const holiday = HOLIDAYS[date.toISOString().slice(0, 10)]
    const weekend = [0, 6].includes(date.getUTCDay())
    const counted = !holiday && !weekend
    if (counted) count += 1
    days.push({ date: new Date(date), holiday, weekend, counted, place: count })
  }
  return days
}

const countDays = (start, end) => daysBetween(start, end).filter((day) => day.counted).length

// ---------- Shared markup ----------

function dateStrip(start, end) {
  const days = daysBetween(start, end)
  const weeks = days.length > 5
  const offset = weeks ? (days[0].date.getUTCDay() + 6) % 7 : 0
  const cells = days.map((day) => {
    const label = day.counted ? `Day ${day.place}` : day.weekend || weeks ? "Off" : "Holiday"
    return `<li class="day${day.counted ? " day-counted" : ""}">${WEEKDAYS[day.date.getUTCDay()]} <b>${day.date.getUTCDate()}</b> ${label}</li>`
  })
  const before = Array(offset).fill(`<li class="day day-outside" aria-hidden="true"></li>`)
  return `<ol class="strip${weeks ? " strip-weeks" : ""}" aria-label="Days in this request">
${[...before, ...cells].join("\n")}
</ol>`
}

function holidayNote(start, end) {
  return daysBetween(start, end)
    .filter((day) => day.holiday && !day.weekend)
    .map((day) => `<p class="mt-2">${formatDay(day.date)} is ${day.holiday}, a public holiday, so it does not count.</p>`)
    .join("\n")
}

function ledger(caption, rows, total) {
  const row = ([label, value], kind = "") =>
    `<tr${kind}><th scope="row">${label}</th><td class="number">${value}</td></tr>`
  return `<table class="ledger">
<caption>${caption}</caption>
<tbody>
${rows.map((entry) => row(entry)).join("\n")}
</tbody>
<tfoot>
${row(total, ` class="total"`)}
</tfoot>
</table>`
}

// The reporting line. `plates` run from the top down, then come the direct reports, if given.
// A list has room for six reports, a spread for four. The rest wait behind "and N more".
function reportingLine({ plates, reports, shape }) {
  const plate = ({ id, kind, name, note }) =>
    `<li class="plate${kind ? ` plate-${kind}` : ""}"${kind === "person" ? ` aria-current="true"` : ""}><b>${id ? `<a href="#${id}">${name}</a>` : name}</b> <span>${note}</span></li>`
  const report = ({ id, name, note }) =>
    `<li>${id ? `<a href="#${id}">${name}</a>` : `<b>${name}</b>`}${note ? ` <span>${note}</span>` : ""}</li>`
  const list = (people) => `<ul>\n${people.map(report).join("\n")}\n</ul>`
  const room = shape === "list" ? 6 : 4
  const more = reports?.slice(room)
  const branch = reports && `
<li class="reports" aria-label="Direct reports">
${reports.length ? list(reports.slice(0, room)) : `<p class="reports-none">No direct reports</p>`}${more.length ? `
<details class="more"><summary>and ${more.length} more</summary>
${list(more)}
</details>` : ""}
</li>`

  return `<ol class="line line-${shape}" aria-label="Reporting line, from the top">
${plates.map(plate).join("\n")}${branch ?? ""}
</ol>`
}

const statusMark = (status, text) => `<span class="status status-${status}">${text}</span>`

// ---------- Employees ----------

function employeePanel(person, people) {
  const find = (id) => people.find((other) => other.id === id)
  const manager = find(person.manager)
  const above = manager && find(manager.manager)
  const plates = [
    above && { id: above.id, name: above.name, note: above.position },
    manager
      ? { id: manager.id, kind: "decides", name: manager.name, note: `${manager.position}. Decides leave requests.` }
      : { kind: "empty", name: "No manager", note: "An HR admin decides leave requests." },
    { kind: "person", name: person.name, note: person.position }
  ].filter(Boolean)
  const former = person.status === "Terminated"
  if (former) plates.splice(plates.length - 2, 1, { id: manager.id, name: manager.name, note: `${manager.position}. Manager on the last day.` })
  const reports = former ? undefined : people
    .filter((other) => other.manager === person.id && other.status !== "Terminated")
    .map(({ id, name, position }) => ({ id, name, note: position }))
  const record = person.record ? `href="${person.record}"` : `role="link" aria-disabled="true"`

  return `<h2 tabindex="-1">${person.name}</h2>
<p class="soft">${person.position}, ${person.department}</p>
${reportingLine({ plates, reports, shape: "list" })}
<dl class="facts panel-section">
<dt>Employee number</dt><dd>${person.number}</dd>
<dt>Status</dt><dd>${person.status ?? "Active"}</dd>${former ? `\n<dt>Last day</dt><dd>${person.ended}</dd>` : ""}
<dt>Hired</dt><dd>${person.hired}</dd>
<dt>Current job from</dt><dd>${person.since}</dd>${person.next ? `
<dt>Next job</dt><dd>${person.next}</dd>` : ""}
</dl>
<p class="panel-section"><a class="button button-primary" ${record}>Open full record</a></p>`
}

// ---------- Leave requests, as an HR admin sees them ----------

function requestPanel(request) {
  const days = countDays(request.start, request.end)
  const total = request.ledger.reduce((sum, [, value]) => sum + value, 0)
  const rows = request.ledger.map(([label, value]) => [label, signed(value)])
  const plates = [
    request.manager
      ? { kind: "decides", name: `${request.manager.name} ${request.status === "waiting" ? "decides" : "decided"}`, note: `${request.manager.position}, the manager` }
      : { kind: "decides", name: request.status === "waiting" ? "You decide" : "You decided", note: "HR admin, because there is no manager" },
    { kind: "person", name: request.name, note: request.position }
  ]

  let sum = ["Balance", total]
  if (request.status === "waiting") {
    rows.push(["This request", signed(-days)])
    sum = [request.manager ? "Balance if approved" : "Balance if you approve", total - days]
  } else if (request.status === "approved") {
    rows.push([`Leave ${formatRange(request.start, request.end)}`, signed(-days)])
    sum = ["Balance", total - days]
  }

  let foot
  if (request.status !== "waiting") {
    foot = `<p class="outcome" tabindex="-1">${statusMark(request.status, `${request.status === "approved" ? "Approved" : "Rejected"} by ${request.manager ? request.manager.name : "you"} on ${request.decided}`)}</p>
<p class="foot-note">${request.status === "approved" ? `The ledger holds the ${plural(days, "day")}.` : "The balance did not change."}</p>`
  } else if (request.manager) {
    foot = `<p><strong>${request.manager.name} decides this request.</strong></p>
<p class="foot-note">An HR admin decides only when an employee has no manager.</p>`
  } else {
    foot = `<div class="decision">
<button class="button" type="button" data-decide="rejected">Reject</button>
<button class="button button-primary" type="button" data-decide="approved">Approve ${plural(days, "day")}</button>
</div>
<p class="foot-note">If you approve, the balance goes from ${total} to ${total - days}.</p>`
  }

  return `<h2 tabindex="-1">${request.name}</h2>
<p class="soft">Annual leave, requested ${request.requested}</p>
${reportingLine({ plates, reports: request.reports.map((name) => ({ name })), shape: "spread" })}
<section class="panel-section">
<h3>${formatRange(request.start, request.end)}: ${plural(days, "day")}</h3>
${dateStrip(request.start, request.end)}
${holidayNote(request.start, request.end)}
</section>
<dl class="facts panel-section">
<dt>Reason</dt><dd>${request.reason}</dd>
</dl>
<div class="panel-section">
${ledger("Annual leave 2027", rows, sum)}${request.leavePage ? `
<p class="mt-2"><a class="link" href="${request.leavePage}">${request.name}’s leave and adjustments</a></p>` : ""}
</div>
<div class="${request.manager ? "panel-section" : "panel-foot"}">
${foot}
</div>`
}

// ---------- Request leave, as an employee sees it ----------

// Returns the first problem with the dates, or null. The server checks the same rules again.
function requestProblem({ start, end, available, taken }) {
  if (end < start) return "The end date is before the start date. Choose a later end date."
  const days = countDays(start, end)
  if (days === 0) return "These dates hold no working days, so there is nothing to request."
  const overlap = taken.find((leave) => start <= leave.end && end >= leave.start)
  if (overlap) return `You already have leave on ${formatRange(overlap.start, overlap.end)}. Choose dates that do not overlap it.`
  if (days > available) return `This is ${plural(days, "day")}. You can request up to ${plural(available, "day")}. Choose an earlier end date.`
  return null
}

function requestCount(start, end) {
  if (end < start) return ""
  return `<h2 class="text-xl mb-2">${formatRange(start, end)}: ${plural(countDays(start, end), "day")}</h2>
${daysBetween(start, end).length > 28 ? "" : dateStrip(start, end)}
${holidayNote(start, end)}`
}

function requestLedger({ start, end, balance, available }) {
  const days = end < start ? 0 : countDays(start, end)
  const left = available - days
  return ledger("Annual leave 2027", [
    ["Balance", balance],
    ...(available < balance ? [["Waiting, 9 – 13 August", signed(available - balance)]] : []),
    ["This request", days ? signed(-days) : 0]
  ], left < 0 ? ["Days you do not have", -left] : ["Left to request after this", left])
}

// One line for the bar above the button, where a phone hides the ledger.
function requestEffect(values) {
  const { start, end, available, manager = "Budi Santoso" } = values
  if (end < start) return "Choose a later end date."
  const days = countDays(start, end)
  if (days === 0) return "These dates hold no working days."
  if (days > available) return `${plural(days, "day")} is ${days - available} more than you can request.`
  if (requestProblem(values)) return "These dates overlap leave you already have."
  return `Leaves ${plural(available - days, "day")} to request. ${manager} decides.`
}

// ---------- Behaviour ----------

const one = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const pageData = () => JSON.parse(one("#page-data").textContent)

function startMenu() {
  const toggle = one(".rail-toggle")
  toggle?.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true")
  })
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || toggle?.getAttribute("aria-expanded") !== "true") return
    toggle.setAttribute("aria-expanded", "false")
    toggle.focus()
  })
}

// A list page: the address (#agus-prasetyo) names the selected row, so Back works.
// The selected row is always a visible one. `showAll` lifts the filters when the address names a hidden row.
// Returns `show`, which draws a record, and `keepVisible`, which every filter calls after it hides rows.
function startList(records, renderPanel, showAll) {
  const body = one("[data-panel]")
  const links = () => all(".row-link")
  const isVisible = (link) => !link.closest("tr").hidden
  const wide = matchMedia("(width >= 64rem)")

  const mark = (id) => links().forEach((link) => {
    if (link.hash === `#${id}`) link.setAttribute("aria-current", "true")
    else link.removeAttribute("aria-current")
  })

  const show = (id, { redraw = true } = {}) => {
    body.innerHTML = renderPanel(records.find((record) => record.id === id), records)
    mark(id)
    if (redraw) one(".line", body)?.classList.add("is-redrawn")
  }

  const keepVisible = () => {
    const visible = links().filter(isVisible)
    document.body.classList.toggle("has-no-rows", visible.length === 0)
    if (visible.some((link) => link.getAttribute("aria-current") === "true")) return
    const next = visible[0]?.hash ?? ""
    if (next) show(next.slice(1))
    else {
      mark(null)
      body.replaceChildren(one("#no-rows-panel").content.cloneNode(true))
    }
    if (location.hash) history.replaceState(null, "", location.pathname + location.search + next)
  }

  const follow = () => {
    const id = location.hash.slice(1)
    // "#add" opens the panel at its own small form. On a phone the panel is otherwise hidden.
    if (id === "add" && one("#add")) {
      document.body.classList.add("has-selection")
      one("#add input").focus()
      return
    }
    const known = records.some((record) => record.id === id)
    const wasOpen = document.body.classList.contains("has-selection")
    document.body.classList.toggle("has-selection", known)
    if (known) {
      if (links().some((link) => link.hash === `#${id}` && !isVisible(link))) showAll()
      show(id)
      one(`.row-link[href="#${id}"]`)?.scrollIntoView({ block: "nearest" })
      if (!wide.matches) {
        scrollTo(0, 0)
        one("h2", body).focus({ preventScroll: true })
      }
    } else if (wasOpen && !wide.matches) {
      one(`.row-link[aria-current="true"]`)?.focus()
    }
  }

  addEventListener("hashchange", follow)
  if (location.hash) follow()

  const table = one(".table-select tbody")
  table.addEventListener("click", (event) => {
    if (!event.target.closest("a")) one(".row-link", event.target.closest("tr"))?.click()
  })
  table.addEventListener("keydown", (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    const visible = links().filter(isVisible)
    const next = visible[visible.indexOf(event.target) + step]
    if (!step || !next) return
    event.preventDefault()
    next.focus()
  })
  return { show, keepVisible }
}

function startEmployees() {
  const form = one("#employee-filters")
  if (!form) return
  const people = pageData()
  const rows = all(".table-select tbody tr")
  const { name, department, status, position } = form.elements
  // Active employees in the whole company. The table holds only a part of them.
  const totals = { Finance: 14, "HR and General Affairs": 9, Operations: 22, Transport: 61, Warehouse: 142 }
  const positionTotals = {
    "Operations Director": 1,
    "HR and General Affairs Manager": 1,
    "Finance Manager": 1,
    "Warehouse Supervisor": 1,
    "Transport Supervisor": 1,
    "HR Officer": 3,
    "Payroll Officer": 2,
    "Payroll Clerk": 1,
    "Accountant": 4,
    "Accounts Clerk": 6,
    "Dispatcher": 9,
    "Transport Clerk": 1,
    "Vehicle Mechanic": 8,
    "Driver": 46,
    "Security Officer": 12,
    "Packing Line Lead": 6,
    "Packing Operator": 96,
    "Warehouse Operator": 44,
    "Cleaner": 5
  }
  const apply = () => {
    one("#clear-position").hidden = !position.value
    const wanted = name.value.trim().toLowerCase()
    let found = 0
    rows.forEach((row, index) => {
      const person = people[index]
      row.hidden = !(person.name.toLowerCase().includes(wanted) &&
        (!department.value || person.department === department.value) &&
        (!position.value || person.position === position.value) &&
        (!status.value || (person.status ?? "Active") === status.value))
      if (!row.hidden) found += 1
    })
    const filtered = wanted || department.value || position.value || status.value !== "Active"
    one("#employee-table").hidden = found === 0
    one("#no-results").hidden = found > 0
    one("#searched").textContent = wanted ? `No employee name contains “${name.value.trim()}”` : "No employee matches these filters"
    let count = filtered ? `${plural(found, "employee")} found` : "1–28 of 248 employees"
    // The table holds the first rows of a filter. The count gives the whole number.
    const whole = position.value && !department.value ? positionTotals[position.value]
      : !position.value ? totals[department.value] : undefined
    if (!wanted && whole && found && status.value === "Active") {
      const what = position.value ? `with the position ${position.value}` : `in ${department.value}`
      count = found < whole ? `${found > 1 ? `1–${found}` : found} of ${whole} employees ${what}` : `${plural(whole, "employee")} ${what}`
    }
    one("#employee-count").textContent = count
    one("#pages").hidden = Boolean(filtered)
    list.keepVisible()
    if (found === 0 && status.value === "Terminated") {
      const other = one("[data-panel] [data-status-link]")
      other.textContent = "Show active employees"
      other.href = "employees.html"
    }
  }
  const showAll = () => {
    name.value = department.value = position.value = ""
    status.value = "Active"
    apply()
  }
  const asked = new URLSearchParams(location.search)
  for (const field of [name, department, status, position]) field.value = asked.get(field.name) ?? field.value
  const list = startList(people, employeePanel, showAll)
  form.addEventListener("input", apply)
  form.addEventListener("submit", (event) => { event.preventDefault(); apply() })
  one("#clear-position").addEventListener("click", () => {
    position.value = ""
    apply()
    position.focus()
  })
  one("#clear-search").addEventListener("click", (event) => {
    event.preventDefault()
    showAll()
    name.focus()
  })
  apply()
}

function startLeaveRequests() {
  const filters = one("#request-filters")
  if (!filters) return
  const requests = pageData()
  const rows = all(".table-select tbody tr")
  const buttons = all("button", filters)

  const recount = () => {
    const tally = (status) => requests.filter((request) => !status || request.status === status).length
    buttons.forEach((button) => { one("b", button).textContent = tally(button.value) })
    one("[data-waiting]").textContent = tally("waiting")
  }

  const choose = (chosen) => {
    buttons.forEach((button) => button.setAttribute("aria-pressed", button === chosen))
    rows.forEach((row, index) => { row.hidden = Boolean(chosen.value) && requests[index].status !== chosen.value })
    list.keepVisible()
  }
  const list = startList(requests, requestPanel, () => choose(buttons[0]))

  filters.addEventListener("click", (event) => {
    const chosen = event.target.closest("button")
    if (chosen) choose(chosen)
  })

  one("[data-panel]").addEventListener("click", (event) => {
    const status = event.target.closest("[data-decide]")?.dataset.decide
    if (!status) return
    const index = requests.findIndex((request) => !request.manager)
    Object.assign(requests[index], { status, decided: "29 July" })
    one(".status", rows[index]).outerHTML = statusMark(status, status === "approved" ? "Approved" : "Rejected")
    recount()
    list.show(requests[index].id, { redraw: false })
    one(".outcome").focus()
  })
}

// A choice swaps its buttons for the result, in the same place.
function startChoices() {
  all("[data-choices]").forEach((group) => {
    group.addEventListener("click", (event) => {
      const choice = event.target.closest("[data-choice]")?.dataset.choice
      if (!choice) return
      all("[data-before]", group).forEach((element) => { element.hidden = true })
      group.dataset.decided = choice
      const result = one(`[data-result="${choice}"]`, group)
      result.hidden = false
      result.focus()
      if (group.dataset.person) all("[data-waiting]").forEach((count) => { count.textContent = Number(count.textContent) - 1 })
    })
  })
}

// Two requests share Thu 12 August. What the page says about that day follows each decision.
function startTeamLeave() {
  const cards = all("[data-person]")
  if (!cards.length) return
  const DAY = "Thu 12 August"

  one(".decide-list").addEventListener("click", () => {
    const [approved, rejected, waiting] = ["approve", "reject", undefined].map((choice) =>
      cards.filter((card) => card.dataset.decided === choice).map((card) => card.dataset.person))

    cards.forEach((card) => {
      const other = cards.find((candidate) => candidate !== card).dataset.person
      const sentence = one("[data-overlap]", card)
      sentence.hidden = rejected.includes(other)
      sentence.textContent = approved.includes(other) ? `${other} is away on ${DAY}.` : `${other} asks for ${DAY} too.`
    })

    let title = `Both away on ${DAY}`
    let note = waiting.length ? "If you approve both requests" : "You approved both requests."
    if (approved.length === 1) {
      title = `${approved[0]} is away on ${DAY}`
      note = waiting.length ? `${waiting[0]} is away too if you approve the request.` : `You rejected the request of ${rejected[0]}.`
    } else if (rejected.length) {
      title = "Week of Mon 9 August"
      note = waiting.length ? `${waiting[0]} is away if you approve the request.` : "Nobody is away. You rejected both requests."
    }
    one("#overlap-title").textContent = title
    one("#overlap-note").textContent = note

    all("[data-week-of]").forEach((row) => {
      if (rejected.includes(row.dataset.weekOf)) {
        all("td", row).forEach((cell) => { cell.className = "is-in"; cell.textContent = "In" })
      }
    })
    if (rejected.length) all(".is-shared").forEach((cell) => cell.classList.remove("is-shared"))
  })
}

function startRequestForm() {
  const form = one("#request-form")
  if (!form) return
  const { start, end } = form.elements
  const rules = pageData()
  const error = one("#dates-error")

  const update = () => {
    if (!start.value || !end.value) return
    const values = { ...rules, start: start.value, end: end.value }
    const problem = requestProblem(values)
    one("#request-count").innerHTML = requestCount(start.value, end.value)
    one("#request-ledger").innerHTML = requestLedger(values)
    one("#request-effect").textContent = requestEffect(values)
    one("#request-submit").textContent = problem ? "Request leave" : `Request ${plural(countDays(start.value, end.value), "day")}`
    one("#dates-error-text").textContent = problem ?? ""
    one("#request-refused")?.remove()
    error.hidden = !problem
    end.setAttribute("aria-invalid", Boolean(problem))
    return problem
  }

  form.addEventListener("input", update)
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    if (update()) return end.focus()
    const days = countDays(start.value, end.value)
    one("#sent-text").textContent = `${formatRange(start.value, end.value)}, ${plural(days, "day")}. Your balance has not changed yet.`
    all("[data-before]").forEach((element) => { element.hidden = true })
    one("#request-sent").hidden = false
    one("#request-sent").focus()
    scrollTo(0, 0)
  })
}

// ---------- Small forms ----------

const say = (element, text) => { element.textContent = text; element.hidden = false }

// Shows or clears the error under one field.
function flag(input, problem, text) {
  input.setAttribute("aria-invalid", Boolean(text))
  if (text) input.setAttribute("aria-describedby", problem.id)
  else input.removeAttribute("aria-describedby")
  one("span", problem).textContent = text
  problem.hidden = !text
  if (text) input.focus()
}

// A form that ends on the same page swaps itself for its result.
function finish(form) {
  all("[data-before]").forEach((element) => { element.hidden = true })
  const done = one(form.dataset.done)
  done.hidden = false
  done.focus()
}

// Departments, positions, leave types and public holidays: a list, the chosen row, and one form to add.
function startNamedList() {
  if (!one("[data-add]")) return
  const { kind, filter, records } = pageData()
  const body = one("[data-panel]")
  const table = one(".table-select tbody")
  const word = filter === "position" ? "title" : "name"
  const Kind = kind[0].toUpperCase() + kind.slice(1)
  let added = 0
  let first

  const dayOf = (iso) => fullDay(parseDate(iso))
  const rowHtml = (record) => {
    const name = escapeText(record.name)
    const link = body ? `<a class="row-link" href="#${record.id}">${name}</a>` : `<strong>${name}</strong>`
    if (!record.date) return `<th scope="row">${link}</th><td class="number">${record.days ?? record.count}</td>`
    const date = dayOf(record.date).slice(0, -5)
    const off = [0, 6].includes(parseDate(record.date).getUTCDay())
    return `<th scope="row">${link}<small class="fold">${date}${off ? " · Falls on a non-working day" : ""}</small></th>
<td class="drop whitespace-nowrap">${date}</td>
<td class="drop">${off ? "Falls on a non-working day" : `<span class="soft">Working day off</span>`}</td>`
  }

  // Puts the row in its place: holidays by date, departments by name, the rest at the end.
  const place = (row, record) => {
    row.innerHTML = rowHtml(record)
    row.dataset.key = record.date ?? (kind === "department" ? record.name.toLowerCase() : "")
    const later = row.dataset.key && all("tr", table).find((other) => other !== row && other.dataset.key > row.dataset.key)
    // A list without an order keeps a changed row where it is.
    if (later || row.dataset.key || !row.isConnected) table.insertBefore(row, later || null)
    one(".row-link", row)?.toggleAttribute("aria-current", false)
  }
  all("tr", table).forEach((row) => {
    const id = one(".row-link", row).hash.slice(1)
    const record = records.find((other) => other.id === id)
    row.dataset.key = record.date ?? (kind === "department" ? record.name.toLowerCase() : "")
  })

  const summary = () => {
    const line = one("[data-summary]")
    if (line) line.textContent = `${records.length} ${kind}s, ${records.reduce((sum, record) => sum + record.count, 0)} active employees.`
  }

  const render = (record) => {
    const copy = document.createElement("div")
    copy.innerHTML = first
    one("form", copy).dataset.record = record.id
    one("h2", copy).textContent = record.name
    one("[name=name]", copy).setAttribute("value", record.name)
    if (filter) {
      const link = one("a.link", copy)
      link.href = `employees.html?${filter}=${encodeURIComponent(record.name)}`
      link.textContent = record.count ? `See ${record.count} active ${record.count === 1 ? "employee" : "employees"}` : "No active employees yet"
      if (!record.count) link.outerHTML = `<span class="soft">No active employees yet</span>`
    }
    const people = one("[data-people]", copy)
    if (people) {
      const shown = record.people ?? []
      people.hidden = !shown.length
      one("h3", people).textContent = shown.length < record.count ? `${shown.length} of ${record.count} employees` : "All employees"
      one("ul", people).innerHTML = shown.map(([name, position]) =>
        `<li><strong>${name}</strong> <span class="block small soft">${position}</span></li>`).join("")
    }
    if (record.days) one("[name=days]", copy).setAttribute("value", record.days)
    if (record.date) {
      one("h2 + p", copy).textContent = dayOf(record.date)
      one("[name=date]", copy).setAttribute("value", record.date)
      const remove = one("[data-delete]", copy)
      remove.dataset.delete = record.id
      remove.textContent = `Delete ${record.name}`
    }
    return copy.innerHTML
  }

  const list = body && ((first = body.innerHTML), startList(records, render, () => {}))

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-add], [data-record]")
    if (!form) return
    event.preventDefault()
    const adding = form.matches("[data-add]")
    const { name, date, days } = form.elements
    const saved = one("[role=status]", form)
    const others = records.filter((record) => record.id !== form.dataset.record)
    all("[aria-invalid]", form).forEach((input) => flag(input, input.closest(".field").parentElement.querySelector(".field-error"), ""))
    saved.hidden = true

    const value = name.value.trim()
    if (date) {
      const problem = date.closest("div:not(.field)").querySelector(".field-error")
      if (!date.value || !date.validity.valid) return flag(date, problem, "Enter a date in this year.")
      const taken = others.find((record) => record.date === date.value)
      if (taken) return flag(date, problem, `This date already has a holiday: ${taken.name}. Choose another date, or change that one.`)
    }
    const problem = name.closest(".field").parentElement.querySelector(`#${name.id}-problem`)
    if (!value) return problem ? flag(name, problem, `Enter a ${word}.`) : name.focus()
    if (problem && others.some((record) => record.name.toLowerCase() === value.toLowerCase())) {
      return flag(name, problem, `A ${kind} with the ${word} ${value} already exists. Choose another ${word}.`)
    }
    if (days && !(Number(days.value) >= 1)) return days.focus()

    const record = adding ? { id: `new-${++added}`, ...(filter && { count: 0 }) } : records.find((other) => other.id === form.dataset.record)
    Object.assign(record, { name: value }, date && { date: date.value }, days && { days: Number(days.value) })
    if (adding) records.push(record)
    const row = adding ? document.createElement("tr") : one(`.row-link[href="#${record.id}"]`).closest("tr")
    place(row, record)
    summary()
    all("[data-empty]").forEach((element) => { element.hidden = true })
    table.closest(".table-area").hidden = false

    if (adding) {
      form.reset()
      say(saved, `${Kind === "Holiday" ? "Holiday" : Kind} added: ${value}.`)
    } else {
      const holder = document.createElement("div")
      holder.innerHTML = render(record)
      one("h2", body).textContent = value
      one("[name=name]", form).setAttribute("value", value)
      if (date) {
        one("h2 + p", body).textContent = dayOf(date.value)
        one("[data-delete]", body).textContent = `Delete ${value}`
      }
      const link = one("a.link", body)
      if (link && filter) link.href = `employees.html?${filter}=${encodeURIComponent(value)}`
      one(".row-link", row).setAttribute("aria-current", "true")
      say(saved, days ? "Changes saved." : date ? "Holiday saved." : filter === "position" ? "Title saved." : "Name saved.")
    }
  })

  // The address can carry a name, so a refused name can be shown as a state.
  const asked = new URLSearchParams(location.search).get("name")
  const adder = one("[data-add]")
  if (asked && kind !== "holiday") {
    adder.elements.name.value = asked
    adder.requestSubmit()
  }

  document.addEventListener("click", (event) => {
    const id = event.target.closest("[data-delete]")?.dataset.delete
    if (!id) return
    const record = records.find((other) => other.id === id)
    one(`.row-link[href="#${id}"]`).closest("tr").remove()
    records.splice(records.indexOf(record), 1)
    const next = one(".row-link")
    say(one("#holiday-deleted"), `Deleted ${record.name}. Leave that is already approved keeps its day count.`)
    if (next) {
      history.replaceState(null, "", next.hash)
      list.show(next.hash.slice(1), { redraw: false })
    } else body.replaceChildren()
    one("#holiday-deleted").focus()
  })
}

function startWeek() {
  const form = one("[data-week]")
  form?.addEventListener("submit", (event) => {
    event.preventDefault()
    const chosen = all("input:checked", form).map((box) => box.value)
    say(one("[role=status]", form), chosen.length ? "Working week saved." : "Choose at least one working day.")
  })
}

function startInvite() {
  const form = one("#invite-form")
  if (!form) return
  const { members } = pageData()
  const { email, role, employee } = form.elements
  const problem = one("#email-problem")
  const sent = one("#invite-sent")

  const check = () => {
    const value = email.value.trim().toLowerCase()
    let text = ""
    if (!value || !email.checkValidity()) text = "Enter an email address, such as name@contoh.example."
    else if (members.includes(value)) text = "This person already has a membership in this company."
    flag(email, problem, text)
    return !text
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault()
    sent.hidden = true
    if (check()) say(sent, `Invitation sent to ${email.value.trim()}. It expires on Thursday 5 August.`)
  })
  all("[data-again]").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault()
    email.value = link.dataset.again
    role.value = "employee"
    const who = link.closest("tr").children[2].textContent.trim()
    if (![...employee.options].some((option) => option.value === who)) employee.add(new Option(who))
    employee.value = who
    flag(email, problem, "")
    email.focus()
  }))
  const asked = new URLSearchParams(location.search).get("email")
  if (asked) {
    email.value = asked
    check()
  }
}

// The reporting line of a chosen manager, as HR sees it before saving.
function chosenLine(managers, manager, name, position, note) {
  const boss = managers[manager]
  const above = boss?.manager
  const plates = [
    above && { name: above, note: managers[above].position },
    boss
      ? { kind: "decides", name: manager, note: `${boss.position}. Decides leave requests.` }
      : { kind: "empty", name: "No manager", note },
    { kind: "person", name, note: position }
  ].filter(Boolean)
  return reportingLine({ plates, shape: "list" })
}

const escapeText = (text) => text.replace(/[&<>"]/g, (mark) => `&#${mark.charCodeAt(0)};`)

function startAddEmployee() {
  const form = one("#employee-form[data-done]")
  if (!form || !one("#live-line")) return
  const { managers } = pageData()
  const { name, manager, position } = form.elements
  form.addEventListener("input", (event) => {
    const who = name.value.trim() || "New employee"
    all("[data-new-name]").forEach((element) => { element.textContent = who })
    if (![name, manager, position].includes(event.target)) return
    one("#live-line").innerHTML = chosenLine(managers, manager.value, escapeText(who), position.value, "HR decides their leave.")
  })
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const missing = [...form.elements].find((element) => element.willValidate && !element.validity.valid)
    if (missing) return missing.reportValidity()
    finish(form)
  })
}

function startChangeJob() {
  const form = one("#job-form")
  if (!form) return
  const { managers, taken, jobs } = pageData()
  const planned = jobs[jobs.length - 1]
  const { position, department, manager, effective_from: date } = form.elements
  const problem = one("#effective-problem")
  const dayMonth = (day) => `${day.getUTCDate()} ${MONTHS[day.getUTCMonth()]}`
  const article = (word) => (/^([AEIO]|HR)/.test(word) ? "an" : "a")
  const check = () => {
    let text = ""
    if (!date.value) text = "Enter the date the change takes effect."
    else if (taken.includes(date.value)) text = `Suharti already has a job from ${fullDay(parseDate(date.value))}. Choose another date.`
    else if (date.value < date.min) text = "Choose a date on or after the hire date, 4 January 2027."
    date.setAttribute("aria-invalid", Boolean(text))
    one("span", problem).textContent = text
    problem.hidden = !text
    return !text
  }
  // What the change means next to the job that is already planned.
  const effect = (day) => {
    if (date.value > planned.from) {
      return `On ${dayMonth(parseDate(planned.from))} the position becomes ${planned.position}, as planned. From ${fullDay(day)}, Suharti is ${article(position.value)} ${position.value} in ${department.value}.`
    }
    const after = `This lasts until ${dayMonth(parseDate(planned.from))}. Then the planned change applies: ${planned.position}, ${planned.department}, manager ${planned.manager}.`
    return date.value < TODAY ? `This counts from ${fullDay(day)}, which has passed. ${after}` : after
  }
  const update = () => {
    const ok = check()
    const day = ok ? parseDate(date.value) : null
    const short = day ? dayMonth(day) : "the new date"
    const before = (ok && jobs.filter((job) => job.from < date.value).pop()) || planned
    for (const field of [position, department, manager]) {
      one(`[data-old="${field.name}"]`).textContent = before[field.name]
      one(`[data-new="${field.name}"]`).innerHTML = `<strong>${field.value || "No manager"}</strong>`
    }
    one("#from-head").textContent = `From ${short}`
    one("#line-title").textContent = `Reporting line from ${short}`
    one("#live-line").innerHTML = chosenLine(managers, manager.value, "Suharti", position.value, "An HR admin decides leave requests.")
    one("#job-submit").textContent = ok ? `Change job from ${short}` : "Change job"
    one("#job-effect").textContent = ok ? effect(day) : "Choose a date to see when this starts."
    return ok
  }
  form.addEventListener("input", update)
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    if (!update()) return date.focus()
    finish(form)
  })
}

function startTerminate() {
  const form = one("#terminate-form")
  if (!form) return
  const date = form.elements.last_day
  form.addEventListener("input", () => {
    if (!date.value) return
    const day = parseDate(date.value)
    all("[data-last-day]").forEach((element) => { element.textContent = fullDay(day) })
  })
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    finish(form)
  })
}

function startAdjust() {
  const form = one("#adjust-form")
  if (!form) return
  const { balance, waiting } = pageData()
  const { days, note } = form.elements
  const buttons = all(".segments button", form)
  const chosen = () => buttons.find((button) => button.getAttribute("aria-pressed") === "true").value
  const values = () => {
    const count = Number(days.value)
    const valid = Number.isInteger(count) && count >= 1
    const change = chosen() === "add" ? count : -count
    return { count, valid, change, after: balance + change }
  }
  const warning = (after) => {
    if (after < 0) return "The balance would be below 0. "
    if (after < waiting) return `The balance would be below the ${waiting} days that wait for a decision. `
    return ""
  }
  const update = () => {
    const { count, valid, after } = values()
    const verb = chosen() === "add" ? "Add" : "Remove"
    one("#adjust-submit").textContent = valid ? `${verb} ${plural(count, "day")}` : `${verb} days`
    one("#adjust-effect").textContent = valid
      ? `${warning(after)}Balance goes from ${balance} to ${number(after)}. Can still be requested goes from ${balance - waiting} to ${Math.max(0, after - waiting)}.`
      : "Enter a whole number of days."
  }
  one(".segments", form).addEventListener("click", (event) => {
    const button = event.target.closest("button")
    if (!button) return
    buttons.forEach((other) => other.setAttribute("aria-pressed", other === button))
    update()
  })
  form.addEventListener("input", update)
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const { count, valid, change, after } = values()
    flag(days, one("#days-problem"), valid ? "" : "Enter a whole number of days, 1 or more.")
    if (!valid) return
    flag(note, one("#note-problem"), note.value.trim() ? "" : "Write a note that says why.")
    if (!note.value.trim()) return
    const unit = (value) => `${number(value)} ${Math.abs(value) === 1 ? "day" : "days"}`
    const row = document.createElement("tr")
    row.innerHTML = `<th scope="row">Adjustment by HR <small></small></th><td class="number">${signed(change)}</td><td class="number">${number(after)}</td>`
    one("small", row).textContent = `29 July. ${note.value.trim()}`
    one(".ledger-page tbody").append(row)
    one(".ledger-page .total .number").textContent = number(after)
    one(".ledger-page tr:last-child .number strong").textContent = Math.max(0, after - waiting)
    one("[data-heading]").textContent = `Annual leave 2027: ${unit(after)}`
    one("[data-heading] + .lead").textContent = after < waiting
      ? `${waiting} days wait for Budi Santoso. That is more than the balance.`
      : `${waiting} days wait for Budi Santoso, so ${after - waiting} can still be requested.`
    one("[data-adjusted]").textContent = `${chosen() === "add" ? "Added" : "Removed"} ${plural(count, "day")}. The balance is now ${number(after)}.`
    finish(form)
  })
}

function startImport() {
  const ready = one("#ready-notice")
  if (ready) ready.hidden = new URLSearchParams(location.search).get("file") !== "ready"
}

function startEdit() {
  const form = one("#employee-form[data-done]")
  if (!form || one("#live-line")) return
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const missing = [...form.elements].find((element) => element.willValidate && !element.validity.valid)
    if (missing) return missing.reportValidity()
    finish(form)
  })
}

// The request form shows Suharti. The address can name Gilang Permana, who has no requests yet.
function startPerson() {
  if (!one("#request-form") || new URLSearchParams(location.search).get("person") !== "gilang-permana") return false
  const facts = { balance: 12, available: 12, taken: [], manager: "Fitri Handayani" }
  one("#page-data").textContent = JSON.stringify(facts)
  const words = { "Budi Santoso": facts.manager, "Warehouse Supervisor": "Accountant", Suharti: "Gilang Permana", "Packing Operator": "Accounts Clerk" }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (node.parentElement.closest("script")) continue
    for (const [from, to] of Object.entries(words)) node.textContent = node.textContent.replaceAll(from, to)
  }
  all(`a[href="my-leave.html"]`).forEach((link) => { link.href = "my-leave-empty.html" })
  one("#request-form").action = "my-leave-empty.html"
  const record = one(`.rail-link[href="my-record.html"]`)
  record.removeAttribute("href")
  record.setAttribute("role", "link")
  record.setAttribute("aria-disabled", "true")
  return true
}

document.documentElement.classList.add("js")
document.addEventListener("DOMContentLoaded", () => {
  startMenu()
  startEmployees()
  startLeaveRequests()
  startChoices()
  startTeamLeave()
  const otherPerson = startPerson()
  startRequestForm()
  if (otherPerson) one("#request-form").dispatchEvent(new Event("input"))
  startImport()
  startEdit()
  startNamedList()
  startWeek()
  startInvite()
  startAddEmployee()
  startChangeJob()
  startTerminate()
  startAdjust()
})
