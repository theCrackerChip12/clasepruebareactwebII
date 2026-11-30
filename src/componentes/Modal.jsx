export default function Modal(props) {
    return (
        <>
            <button type="button" className="btn-solid theme-primary" data-bs-toggle="dialog" data-bs-target={`#${props.id}`}>
                {props.boton}
            </button>

            <dialog className="dialog" id={props.id} aria-labelledby="exampleDialogLabel">
                <div className="dialog-header">
                    <h1 className="dialog-title" id="exampleDialogLabel">
                        {props.titulo}
                    </h1>
                    <button type="button" className="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
                </div>
                <div className="dialog-body">
                    <p>
                        {props.descripcion}
                    </p>
                    <img src={props.imagen} alt="" style={{width:"100%"}}/>
                </div>
                <div className="dialog-footer">
                    <button type="button" className="btn-solid theme-secondary" data-bs-dismiss="dialog">Close</button>
                    <button type="button" className="btn-solid theme-primary">Save changes</button>
                </div>
            </dialog>
        </>
    )
}