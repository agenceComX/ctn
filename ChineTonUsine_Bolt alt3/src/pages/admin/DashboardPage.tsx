import React, { useState, useEffect } from 'react';
import { Users, Plus, Pencil, Trash2, Search, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../lib/services/userService';
import { User } from '../../types';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import AdminLayout from '../../layouts/AdminLayout';
import { useLanguage } from '../../context/LanguageContext';

const AdminDashboardPage: React.FC = () => {
  const { t } = useLanguage();

  const { user: currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'admin' | 'supplier' | 'customer' | 'sourcer'>('customer');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Load users
  const loadUsers = async () => {
    setLoading(true);
    try {
      const usersData = await userService.getUsers();
      setUsers(usersData);
    } catch (err: unknown) {
      console.error(t('erreur.chargement.utilisateurs'), err);
      setError(err instanceof Error ? err.message : t('erreur.chargement.utilisateurs'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = !roleFilter || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Mock statistics
  const stats = {
    totalUsers: users.length,
    totalSuppliers: users.filter(u => u.role === 'supplier').length,
    totalCustomers: users.filter(u => u.role === 'customer').length,
    totalAdmins: users.filter(u => u.role === 'admin').length,
    pendingProducts: 45,
    totalOrders: 567,
    monthlyRevenue: 45678.90,
    pendingReviews: 23
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await userService.createUser(email, password, name, role);
      setSuccess(t('utilisateur.cree.succes').replace('{{email}}', email));
      setShowAddUserModal(false);
      resetForm();
      loadUsers();
    } catch (err: unknown) {
      console.error(t('erreur.creation'), err);
      setError(err instanceof Error ? err.message : t('erreur.creation.utilisateur'));
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!selectedUser) return;

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await userService.deleteUser(selectedUser.id);
      setSuccess(t('utilisateur.supprime.succes').replace('{{email}}', selectedUser.email));
      setShowDeleteConfirm(false);
      setSelectedUser(null);
      loadUsers();
    } catch (err: unknown) {
      console.error(t('erreur.suppression'), err);
      setError(err instanceof Error ? err.message : t('erreur.suppression.utilisateur'));
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setRole('customer');
    setSelectedUser(null);
    setError('');
    setSuccess('');
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setEmail(user.email);
    setName(user.name);
    setRole(user.role);
    setShowEditUserModal(true);
  };

  const openDeleteConfirm = (user: User) => {
    setSelectedUser(user);
    setShowDeleteConfirm(true);
  };

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <Users className="h-8 w-8 text-blue-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">{t('total')}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{stats.totalUsers}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <Users className="h-8 w-8 text-red-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">{t('admins')}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{stats.totalAdmins}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <Users className="h-8 w-8 text-orange-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">{t('fournisseurs')}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{stats.totalSuppliers}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <Users className="h-8 w-8 text-green-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">{t('clients')}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{stats.totalCustomers}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <Users className="h-8 w-8 text-green-500" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">{t('actifs')}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">4</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
      <div className="px-4 py-5 sm:px-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">{t('gestion.utilisateurs')}</h3>
          <p className="text-sm text-gray-500 mt-1">{t('gerer.tous.utilisateurs')}</p>
        </div>
        <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-4">
          <Input
            type="text"
            placeholder={t('rechercher.par.nom.email')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64"
            leftIcon={<Search className="h-5 w-5 text-gray-400" />}
          />
          <Select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            options={[
              { value: '', label: t('tous.les.roles') },
              { value: 'customer', label: t('role.client') },
              { value: 'supplier', label: t('role.fournisseur') },
              { value: 'admin', label: t('role.administrateur') },
            ]}
            className="w-full sm:w-40"
          />
          <Button onClick={() => setShowAddUserModal(true)} variant="primary" className="flex items-center justify-center">
            <Plus className="h-5 w-5 mr-2" />
            {t('nouvel.utilisateur')}
          </Button>
          <Button variant="secondary" className="flex items-center justify-center">
            <RefreshCw className="h-5 w-5 mr-2" />
            {t('synchroniser')}
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <span className="text-gray-500">{t('chargement.utilisateurs')}</span>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="flex justify-center items-center py-10">
            <span className="text-gray-500">{t('aucun.utilisateur.trouve')}</span>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('utilisateur')}</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('role')}</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('statut')}</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('derniere.connexion')}</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('date.creation')}</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.role === 'admin' ? 'bg-red-100 text-red-800' :
                      user.role === 'supplier' ? 'bg-blue-100 text-blue-800' :
                        user.role === 'customer' ? 'bg-green-100 text-green-800' :
                          'bg-purple-100 text-purple-800'
                      }`}>
                      {t(`role.${user.role}`)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {t('actif')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {t('jamais')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date().toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => openEditModal(user)} className="text-blue-600 hover:text-blue-900 mr-4">
                      <Pencil className="h-5 w-5" />
                    </button>
                    <button onClick={() => openDeleteConfirm(user)} className="text-red-600 hover:text-red-900">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{t('ajouter.un.nouvel.utilisateur')}</h2>
            {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
            {success && <div className="mb-4 text-green-600 text-sm">{success}</div>}
            <form onSubmit={handleAddUser} className="space-y-4">
              <Input
                label={t('email')}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label={t('mot.de.passe')}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
              <Input
                label={t('nom')}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Select
                label={t('role')}
                value={role}
                onChange={(e) => setRole(e.target.value as 'admin' | 'supplier' | 'customer' | 'sourcer')}
                options={[
                  { value: 'customer', label: t('role.client') },
                  { value: 'supplier', label: t('role.fournisseur') },
                  { value: 'admin', label: t('role.administrateur') },
                  { value: 'sourcer', label: t('role.sourcer') },
                ]}
              />
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="secondary" onClick={() => {
                  setShowAddUserModal(false);
                  resetForm();
                }}>
                  {t('annuler')}</Button>
                <Button type="submit" variant="primary" disabled={loading}>
                  {t('ajouter')}</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditUserModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{t('modifier.utilisateur')}</h2>
            {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
            {success && <div className="mb-4 text-green-600 text-sm">{success}</div>}
            <form onSubmit={async (e) => {
              e.preventDefault();
              setError('');
              setSuccess('');
              setLoading(true);
              try {
                await userService.updateUser(selectedUser.id, { email, name, role });
                setSuccess(t('utilisateur.mis.a.jour.succes'));
                setShowEditUserModal(false);
                resetForm();
                loadUsers();
              } catch (err: unknown) {
                console.error(t('erreur.mise.a.jour'), err);
                setError(err instanceof Error ? err.message : t('erreur.mise.a.jour.utilisateur'));
              } finally {
                setLoading(false);
              }
            }} className="space-y-4">
              <Input
                label={t("email")}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={true} // Email should not be editable
              />
              <Input
                label={t("nom")}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Select
                label={t("role")}
                value={role}
                onChange={(e) => setRole(e.target.value as 'admin' | 'supplier' | 'customer' | 'sourcer')}
                options={[
                  { value: 'customer', label: t('role.client') },
                  { value: 'supplier', label: t('role.fournisseur') },
                  { value: 'admin', label: t('role.administrateur') },
                  { value: 'sourcer', label: t('role.sourcer') },
                ]}
              />
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="secondary" onClick={() => {
                  setShowEditUserModal(false);
                  resetForm();
                }}>
                  {t('annuler')}</Button>
                <Button type="submit" variant="primary" disabled={loading}>
                  {t('mettre.jour')}</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete User Confirmation Modal */}
      {showDeleteConfirm && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{t('confirmer.la.suppression')}</h2>
            <p className="text-gray-700 mb-4">
              Êtes-vous sûr de vouloir supprimer l'utilisateur <span className="font-semibold">{selectedUser.email}</span> ? Cette action est irréversible.
            </p>
            {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
            {success && <div className="mb-4 text-green-600 text-sm">{success}</div>}
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
                {t('annuler')}</Button>
              <Button type="button" variant="danger" onClick={handleDeleteUser} disabled={loading}>
                {t('supprimer')}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'users':
        return renderUsers();
      default:
        return renderOverview();
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-100">
        <div className="bg-blue-800 pb-32">
          <header className="py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold text-white">{t('administration')}</h1>
              <p className="text-blue-100 mt-2">{t('bienvenue.administrateur').replace('{{name}}', currentUser?.name || '')}</p>
            </div>
          </header>
        </div>

        <main className="-mt-32">
          <div className="max-w-7xl mx-auto pb-12 px-4 sm:px-6 lg:px-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow px-5 py-6 sm:px-6">
              <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
                <nav className="-mb-px flex space-x-8">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`${activeTab === 'overview'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                  >
                    {t('vue.d.ensemble')}
                  </button>
                  <button
                    onClick={() => setActiveTab('users')}
                    className={`${activeTab === 'users'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                  >
                    {t('utilisateurs')}</button>
                </nav>
              </div>

              {renderContent()}
            </div>
          </div>
        </main>

        {/* Add User Modal */}
        {showAddUserModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{t('ajouter.un.nouvel.utilisateur')}</h2>
              {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
              {success && <div className="mb-4 text-green-600 text-sm">{success}</div>}
              <form onSubmit={handleAddUser} className="space-y-4">
                <Input
                  label={t("email")}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Input
                  label={t("mot.de.passe")}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
                <Input
                  label={t("nom")}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Select
                  label={t("role")}
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'admin' | 'supplier' | 'customer' | 'sourcer')}
                  options={[
                    { value: 'customer', label: t('role.client') },
                    { value: 'supplier', label: t('role.fournisseur') },
                    { value: 'admin', label: t('role.administrateur') },
                    { value: 'sourcer', label: t('role.sourcer') },
                  ]}
                />
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="secondary" onClick={() => {
                    setShowAddUserModal(false);
                    resetForm();
                  }}>
                    {t('annuler')}</Button>
                  <Button type="submit" variant="primary" disabled={loading}>
                    {t('ajouter')}</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit User Modal */}
        {showEditUserModal && selectedUser && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{t('modifier.utilisateur')}</h2>
              {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
              {success && <div className="mb-4 text-green-600 text-sm">{success}</div>}
              <form onSubmit={async (e) => {
                e.preventDefault();
                setError('');
                setSuccess('');
                setLoading(true);
                try {
                  await userService.updateUser(selectedUser.id, { email, name, role });
                  setSuccess(t('utilisateur.mis.a.jour.succes'));
                  setShowEditUserModal(false);
                  resetForm();
                  loadUsers();
                } catch (err: unknown) {
                  console.error(t('erreur.mise.a.jour'), err);
                  setError(err instanceof Error ? err.message : t('erreur.mise.a.jour.utilisateur'));
                } finally {
                  setLoading(false);
                }
              }} className="space-y-4">
                <Input
                  label={t("email")}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={true} // Email should not be editable
                />
                <Input
                  label={t("nom")}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Select
                  label={t("role")}
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'admin' | 'supplier' | 'customer' | 'sourcer')}
                  options={[
                    { value: 'customer', label: t('role.client') },
                    { value: 'supplier', label: t('role.fournisseur') },
                    { value: 'admin', label: t('role.administrateur') },
                    { value: 'sourcer', label: t('role.sourcer') },
                  ]}
                />
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="secondary" onClick={() => {
                    setShowEditUserModal(false);
                    resetForm();
                  }}>
                    {t('annuler')}</Button>
                  <Button type="submit" variant="primary" disabled={loading}>
                    {t('mettre.jour')}</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete User Confirmation Modal */}
        {showDeleteConfirm && selectedUser && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{t('confirmer.la.suppression')}</h2>
              <p className="text-gray-700 mb-4">
                Êtes-vous sûr de vouloir supprimer l'utilisateur <span className="font-semibold">{selectedUser.email}</span> ? Cette action est irréversible.
              </p>
              {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
              {success && <div className="mb-4 text-green-600 text-sm">{success}</div>}
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
                  {t('annuler')}</Button>
                <Button type="button" variant="danger" onClick={handleDeleteUser} disabled={loading}>
                  {t('supprimer')}</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;