import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

/* ── API ── */
const API = axios.create({ 
   baseURL: 'https://api.asadinfo.com/api' 
})
API.interceptors.request.use(cfg => {
  const t = localStorage.getItem('token')
  if (t) cfg.headers.Authorization = `Bearer ${t}`
  return cfg
})

export const loginAPI          = d  => API.post('/auth/login', d)
export const getProfileAPI     = () => API.get('/user/profile')
export const updateProfileAPI  = d  => API.put('/user/profile', d)
export const getAllProjectsAPI = p  => API.get('/projects', { params: p })
export const getTopProjectsAPI = () => API.get('/projects/top')
export const getMyProjectsAPI  = () => API.get('/projects/my')
export const createProjectAPI  = d  => API.post('/projects', d)
export const updateProjectAPI  = (id,d) => API.put(`/projects/${id}`, d)
export const deleteProjectAPI  = id => API.delete(`/projects/${id}`)
export const sendContactAPI    = d  => API.post('/contact', d)

/* ── AUTH SLICE ── */
export const login = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try { const r = await loginAPI(data); localStorage.setItem('token', r.data.token); return r.data }
  catch(e) { return rejectWithValue(e.response?.data?.message || 'Login failed') }
})
export const fetchProfile = createAsyncThunk('auth/profile', async (_, { rejectWithValue }) => {
  try { return (await getProfileAPI()).data.data }
  catch(e) { return rejectWithValue(e.response?.data?.message) }
})
export const updateProfile = createAsyncThunk('auth/updateProfile', async (data, { rejectWithValue }) => {
  try { return (await updateProfileAPI(data)).data.data }
  catch(e) { return rejectWithValue(e.response?.data?.message) }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, token: localStorage.getItem('token') || null, loading: false, error: null },
  reducers: {
    logout(s) { s.user = null; s.token = null; localStorage.removeItem('token') },
    clearError(s) { s.error = null },
  },
  extraReducers: b => {
    const p = s => { s.loading = true; s.error = null }
    const r = (s,a) => { s.loading = false; s.error = a.payload }
    b
      .addCase(login.pending, p).addCase(login.rejected, r)
      .addCase(login.fulfilled, (s,a) => { s.loading=false; s.user=a.payload.user; s.token=a.payload.token })
      .addCase(fetchProfile.pending, p).addCase(fetchProfile.rejected, r)
      .addCase(fetchProfile.fulfilled, (s,a) => { s.loading=false; s.user=a.payload })
      .addCase(updateProfile.pending, p).addCase(updateProfile.rejected, r)
      .addCase(updateProfile.fulfilled, (s,a) => { s.loading=false; s.user=a.payload })
  },
})
export const { logout, clearError } = authSlice.actions

/* ── PROJECT SLICE ── */
export const fetchTopProjects = createAsyncThunk('projects/top', async (_, {rejectWithValue}) => {
  try { return (await getTopProjectsAPI()).data.data } catch(e) { return rejectWithValue(e.response?.data?.message) }
})
export const fetchAllProjects = createAsyncThunk('projects/all', async (p, {rejectWithValue}) => {
  try { return (await getAllProjectsAPI(p)).data.data } catch(e) { return rejectWithValue(e.response?.data?.message) }
})
export const fetchMyProjects = createAsyncThunk('projects/my', async (_, {rejectWithValue}) => {
  try { return (await getMyProjectsAPI()).data.data } catch(e) { return rejectWithValue(e.response?.data?.message) }
})
export const createProject = createAsyncThunk('projects/create', async (d, {rejectWithValue}) => {
  try { return (await createProjectAPI(d)).data.data } catch(e) { return rejectWithValue(e.response?.data?.message) }
})
export const updateProject = createAsyncThunk('projects/update', async ({id,data}, {rejectWithValue}) => {
  try { return (await updateProjectAPI(id,data)).data.data } catch(e) { return rejectWithValue(e.response?.data?.message) }
})
export const deleteProject = createAsyncThunk('projects/delete', async (id, {rejectWithValue}) => {
  try { await deleteProjectAPI(id); return id } catch(e) { return rejectWithValue(e.response?.data?.message) }
})

const projectSlice = createSlice({
  name: 'projects',
  initialState: { top:[], all:[], my:[], loading:false, error:null },
  reducers: {},
  extraReducers: b => {
    const p=s=>{ s.loading=true; s.error=null }
    const r=(s,a)=>{ s.loading=false; s.error=a.payload }
    b
      .addCase(fetchTopProjects.pending,p).addCase(fetchTopProjects.rejected,r).addCase(fetchTopProjects.fulfilled,(s,a)=>{ s.loading=false; s.top=a.payload })
      .addCase(fetchAllProjects.pending,p).addCase(fetchAllProjects.rejected,r).addCase(fetchAllProjects.fulfilled,(s,a)=>{ s.loading=false; s.all=a.payload })
      .addCase(fetchMyProjects.pending, p).addCase(fetchMyProjects.rejected, r).addCase(fetchMyProjects.fulfilled, (s,a)=>{ s.loading=false; s.my=a.payload })
      .addCase(createProject.pending,   p).addCase(createProject.rejected,   r).addCase(createProject.fulfilled,  (s,a)=>{ s.loading=false; s.my.unshift(a.payload) })
      .addCase(updateProject.pending,   p).addCase(updateProject.rejected,   r).addCase(updateProject.fulfilled,  (s,a)=>{ s.loading=false; s.my=s.my.map(x=>x._id===a.payload._id?a.payload:x) })
      .addCase(deleteProject.pending,   p).addCase(deleteProject.rejected,   r).addCase(deleteProject.fulfilled,  (s,a)=>{ s.loading=false; s.my=s.my.filter(x=>x._id!==a.payload) })
  },
})

/* ── STORE ── */
export const store = configureStore({
  reducer: { auth: authSlice.reducer, projects: projectSlice.reducer },
})
