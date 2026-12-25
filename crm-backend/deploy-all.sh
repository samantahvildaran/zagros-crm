
#!/usr/bin/env bash

set -e

# ==========================================================
# WooCaPlus Deployment Tool
# ==========================================================

# ----------------------------------------------------------
# Project Configuration
# ----------------------------------------------------------

BASE_DIR="/home/deploy/apps"

declare -A PROJECT_PATHS
declare -A PM2_NAMES

PROJECT_PATHS[backend]="$BASE_DIR/backend"
PROJECT_PATHS[admin]="$BASE_DIR/admin"
PROJECT_PATHS[user]="$BASE_DIR/user"

PM2_NAMES[backend]="woocaplus-user-backend"
PM2_NAMES[admin]="woocaplus-admin"
PM2_NAMES[user]="woocaplus-user-frontend"


# ==========================================================
# Helper Functions
# ==========================================================

run_cmd() {

    echo
    echo ">>> $*"
    echo "----------------------------------------"

    "$@"

    echo "----------------------------------------"
    echo "✓ Command completed successfully"

}


# ==========================================================
# Select Project
# ==========================================================

select_project() {

    echo
    echo "========================================"
    echo "      WooCaPlus Deployment Tool"
    echo "========================================"
    echo

    echo "Select project:"
    echo

    echo "1) Backend"
    echo "   Path: ${PROJECT_PATHS[backend]}"
    echo "   PM2 : ${PM2_NAMES[backend]}"
    echo

    echo "2) Admin"
    echo "   Path: ${PROJECT_PATHS[admin]}"
    echo "   PM2 : ${PM2_NAMES[admin]}"
    echo

    echo "3) User Front"
    echo "   Path: ${PROJECT_PATHS[user]}"
    echo "   PM2 : ${PM2_NAMES[user]}"
    echo

    echo "4) All Projects"
    echo

    echo "5) Exit"
    echo

    read -rp "Select project [1-5]: " PROJECT_CHOICE

    case "$PROJECT_CHOICE" in

        1)
            PROJECTS=("backend")
            ;;

        2)
            PROJECTS=("admin")
            ;;

        3)
            PROJECTS=("user")
            ;;

        4)
            PROJECTS=("backend" "admin" "user")
            ;;

        5)
            echo
            echo "Exiting..."
            exit 0
            ;;

        *)
            echo
            echo "ERROR: Invalid project selection."
            exit 1
            ;;

    esac

}


# ==========================================================
# Select Action
# ==========================================================

select_action() {

    echo
    echo "========================================"
    echo "             Select Action"
    echo "========================================"
    echo

    echo "1) Build & Restart"
    echo "2) Install Dependencies"
    echo "3) Install + Build + Restart"
    echo "4) Restart Only"
    echo "5) Exit"
    echo

    read -rp "Select action [1-5]: " ACTION_CHOICE

    case "$ACTION_CHOICE" in

        1)
            ACTION="build_restart"
            ACTION_NAME="Build & Restart"
            ;;

        2)
            ACTION="install"
            ACTION_NAME="Install Dependencies"
            ;;

        3)
            ACTION="install_build_restart"
            ACTION_NAME="Install + Build + Restart"
            ;;

        4)
            ACTION="restart"
            ACTION_NAME="Restart Only"
            ;;

        5)
            echo
            echo "Exiting..."
            exit 0
            ;;

        *)
            echo
            echo "ERROR: Invalid action selection."
            exit 1
            ;;

    esac

}


# ==========================================================
# Deploy Project
# ==========================================================

deploy_project() {

    local PROJECT="$1"
    local PROJECT_PATH="${PROJECT_PATHS[$PROJECT]}"
    local PM2_NAME="${PM2_NAMES[$PROJECT]}"

    echo
    echo
    echo "========================================"
    echo " Deploying: $PROJECT"
    echo "========================================"
    echo

    echo "Project Path:"
    echo "$PROJECT_PATH"

    echo

    echo "PM2 Process:"
    echo "$PM2_NAME"

    echo

    # ------------------------------------------------------
    # Check Project Directory
    # ------------------------------------------------------

    if [[ ! -d "$PROJECT_PATH" ]]; then

        echo
        echo "ERROR: Project directory does not exist:"
        echo "$PROJECT_PATH"

        return 1

    fi


    # ------------------------------------------------------
    # Move to Project Directory
    # ------------------------------------------------------

    cd "$PROJECT_PATH"

    run_cmd pwd


    # ------------------------------------------------------
    # Execute Selected Action
    # ------------------------------------------------------

    case "$ACTION" in

        build_restart)

            run_cmd npm run build

            run_cmd pm2 restart "$PM2_NAME"

            ;;


        install)

            run_cmd npm install

            ;;


        install_build_restart)

            run_cmd npm install

            run_cmd npm run build

            run_cmd pm2 restart "$PM2_NAME"

            ;;


        restart)

            run_cmd pm2 restart "$PM2_NAME"

            ;;


        *)

            echo
            echo "ERROR: Unknown action."
            return 1

            ;;

    esac


    echo
    echo "========================================"
    echo " ✓ $PROJECT completed successfully"
    echo "========================================"

}


# ==========================================================
# Main
# ==========================================================

select_project

select_action


# ==========================================================
# Deployment Summary
# ==========================================================

echo
echo
echo "========================================"
echo "        Deployment Summary"
echo "========================================"
echo

echo "Selected Projects:"
echo

for PROJECT in "${PROJECTS[@]}"; do

    echo "  - $PROJECT"
    echo "    Path: ${PROJECT_PATHS[$PROJECT]}"
    echo "    PM2 : ${PM2_NAMES[$PROJECT]}"
    echo

done

echo "Action:"
echo "  $ACTION_NAME"

echo
echo "========================================"
echo


# ==========================================================
# Confirmation
# ==========================================================

read -rp "Continue with deployment? [y/N]: " CONFIRM

if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then

    echo
    echo "Deployment cancelled."
    exit 0

fi


# ==========================================================
# Deploy Selected Projects
# ==========================================================

for PROJECT in "${PROJECTS[@]}"; do

    deploy_project "$PROJECT"

done


# ==========================================================
# Final Result
# ==========================================================

echo
echo
echo "========================================"
echo "   Deployment Completed Successfully"
echo "========================================"
echo

echo "PM2 Status:"
echo

pm2 list

echo
echo "Done."
echo
