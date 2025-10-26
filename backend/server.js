import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Configurar Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Error: Faltan variables de entorno de Supabase');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Middleware de seguridad
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de 100 requests por IP por ventana
  message: 'Demasiadas solicitudes desde esta IP, intenta de nuevo más tarde.'
});
app.use(limiter);

// CORS - permitir frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Middleware para parsear JSON
app.use(express.json());

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================================
// RUTAS DE PRODUCTOS
// ============================================================

// GET /api/products - Obtener todos los productos
app.get('/api/products', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products:', error);
      return res.status(500).json({ error: 'Error al obtener productos' });
    }

    res.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/products/:id - Obtener producto por ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) {
      console.error('Error fetching product:', error);
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// POST /api/products - Crear nuevo producto
app.post('/api/products', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .insert([req.body])
      .select()
      .single();

    if (error) {
      console.error('Error creating product:', error);
      return res.status(400).json({ error: 'Error al crear producto' });
    }

    res.status(201).json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// PUT /api/products/:id - Actualizar producto
app.put('/api/products/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .update(req.body)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating product:', error);
      return res.status(400).json({ error: 'Error al actualizar producto' });
    }

    res.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// DELETE /api/products/:id - Eliminar producto
app.delete('/api/products/:id', async (req, res) => {
  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', req.params.id);

    if (error) {
      console.error('Error deleting product:', error);
      return res.status(400).json({ error: 'Error al eliminar producto' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// ============================================================
// RUTAS DE CAJONES (DRAWERS)
// ============================================================

// GET /api/drawers - Obtener todos los cajones
app.get('/api/drawers', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('drawers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching drawers:', error);
      return res.status(500).json({ error: 'Error al obtener cajones' });
    }

    res.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/drawers/:id - Obtener cajón por ID
app.get('/api/drawers/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('drawers')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) {
      console.error('Error fetching drawer:', error);
      return res.status(404).json({ error: 'Cajón no encontrado' });
    }

    res.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// POST /api/drawers - Crear nuevo cajón
app.post('/api/drawers', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('drawers')
      .insert([req.body])
      .select()
      .single();

    if (error) {
      console.error('Error creating drawer:', error);
      return res.status(400).json({ error: 'Error al crear cajón' });
    }

    res.status(201).json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// ============================================================
// RUTAS DE EFICIENCIA DE EMPLEADOS
// ============================================================

// GET /api/employee-efficiency - Obtener todos los registros de eficiencia
app.get('/api/employee-efficiency', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('employee_efficiency')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching employee efficiency:', error);
      return res.status(500).json({ error: 'Error al obtener registros de eficiencia' });
    }

    res.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/employee-efficiency/:id - Obtener registro por ID
app.get('/api/employee-efficiency/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('employee_efficiency')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) {
      console.error('Error fetching employee efficiency record:', error);
      return res.status(404).json({ error: 'Registro no encontrado' });
    }

    res.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// POST /api/employee-efficiency - Crear nuevo registro de eficiencia
app.post('/api/employee-efficiency', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('employee_efficiency')
      .insert([req.body])
      .select()
      .single();

    if (error) {
      console.error('Error creating employee efficiency record:', error);
      return res.status(400).json({ error: 'Error al crear registro de eficiencia' });
    }

    res.status(201).json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// ============================================================
// RUTAS DE ESTADÍSTICAS Y ANÁLISIS
// ============================================================

// GET /api/stats/overview - Estadísticas generales
app.get('/api/stats/overview', async (req, res) => {
  try {
    // Obtener conteos de cada tabla
    const [productsResult, drawersResult, efficiencyResult] = await Promise.all([
      supabase.from('products').select('*', { count: 'exact', head: true }),
      supabase.from('drawers').select('*', { count: 'exact', head: true }),
      supabase.from('employee_efficiency').select('*', { count: 'exact', head: true })
    ]);

    // Obtener productos próximos a vencer (próximos 7 días)
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);
    
    const { data: expiringProducts } = await supabase
      .from('products')
      .select('*')
      .lte('expiry_date', sevenDaysFromNow.toISOString().split('T')[0]);

    // Obtener estadísticas de eficiencia
    const { data: efficiencyStats } = await supabase
      .from('employee_efficiency')
      .select('accuracy_score, items_packed, duration_seconds');

    const stats = {
      totalProducts: productsResult.count || 0,
      totalDrawers: drawersResult.count || 0,
      totalEfficiencyRecords: efficiencyResult.count || 0,
      expiringProducts: expiringProducts?.length || 0,
      averageItemsPacked: efficiencyStats?.length > 0 
        ? Math.round(efficiencyStats.reduce((sum, record) => sum + record.items_packed, 0) / efficiencyStats.length)
        : 0,
      averageDuration: efficiencyStats?.length > 0
        ? Math.round(efficiencyStats.reduce((sum, record) => sum + record.duration_seconds, 0) / efficiencyStats.length)
        : 0,
      passRate: efficiencyStats?.length > 0
        ? Math.round((efficiencyStats.filter(record => record.accuracy_score === 'Pass').length / efficiencyStats.length) * 100)
        : 0
    };

    res.json(stats);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// ============================================================
// RUTA DE SALUD
// ============================================================

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'HackMTY App Backend API'
  });
});

// ============================================================
// MANEJO DE ERRORES
// ============================================================

// Ruta 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware de manejo de errores
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// ============================================================
// INICIAR SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log(`🚀 Servidor HackMTY App Backend ejecutándose en puerto ${PORT}`);
  console.log(`📊 API disponible en: http://localhost:${PORT}/api`);
  console.log(`🏥 Health check en: http://localhost:${PORT}/health`);
});

export default app;
