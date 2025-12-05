import Home from './Pages/Home';
import Signin from './Pages/Signin';
import { BrowserRouter as Router, Switch, Redirect, Route } from "react-router-dom";
import MemberDashboard from './Pages/Dashboard/MemberDashboard/MemberDashboard';
import Allbooks from './Pages/Allbooks';
import Header from './Components/Header';
import AdminDashboard from './Pages/Dashboard/AdminDashboard/AdminDashboard';
import IssueBook from "./Pages/IssueBook";   // ✅ Add IssueBook page
import { useContext } from "react";
import { AuthContext } from "./Context/AuthContext";

function App() {

  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Header />
      <div className="App">
        <Switch>

          {/* Home Page */}
          <Route exact path='/'>
            <Home />
          </Route>

          {/* Signin Page */}
          <Route exact path='/signin'>
            {user
              ? (user.isAdmin
                ? <Redirect to='/dashboard@admin' />
                : <Redirect to='/dashboard@member' />)
              : <Signin />
            }
          </Route>

          {/* Member Dashboard */}
          <Route exact path='/dashboard@member'>
            {user
              ? (!user.isAdmin
                ? <MemberDashboard />
                : <Redirect to='/' />)
              : <Redirect to='/signin' />}
          </Route>

          {/* Admin Dashboard */}
          <Route exact path='/dashboard@admin'>
            {user
              ? (user.isAdmin
                ? <AdminDashboard />
                : <Redirect to='/' />)
              : <Redirect to='/signin' />}
          </Route>

          {/* All Books Page */}
          <Route exact path='/books'>
            <Allbooks />
          </Route>

          {/* Issue Book Page */}
          <Route exact path='/issue-book'>
            {user
              ? <IssueBook />
              : <Redirect to="/signin" />
            }
          </Route>

        </Switch>
      </div>
    </Router>
  );
}

export default App;
